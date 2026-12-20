-- Reassign any milk_subscriptions from duplicate Daily Fresh Veggie Box plans to the primary plan (MIN(id)) and remove duplicates
UPDATE milk_subscriptions
SET plan_id = (SELECT MIN(id) FROM milk_subscription_plans WHERE name = 'Daily Fresh Veggie Box')
WHERE plan_id IN (
  SELECT id FROM milk_subscription_plans
  WHERE name = 'Daily Fresh Veggie Box'
    AND id <> (SELECT MIN(id) FROM milk_subscription_plans WHERE name = 'Daily Fresh Veggie Box')
);

DELETE FROM milk_subscription_plans
WHERE name = 'Daily Fresh Veggie Box'
  AND id <> (SELECT MIN(id) FROM milk_subscription_plans WHERE name = 'Daily Fresh Veggie Box');

-- Backfill active Veggie Box subscription from delivered ₹499 Veggie Box order (e.g. ₹539 with ₹40 delivery) if none active
INSERT INTO milk_subscriptions (customer_id, plan_id, quantity_ml, frequency, custom_days, delivery_address, delivery_time, monthly_amount, status, payment_method, payment_status, start_date)
SELECT o.user_id, msp.id, 500, 'daily', '[]', COALESCE(o.shipping_address, ''), 'morning', msp.monthly_price, 'active', COALESCE(o.payment_method, 'cod'), 'success', COALESCE(o.created_at::date, CURRENT_DATE)
FROM orders o
JOIN milk_subscription_plans msp ON msp.is_active = true AND ROUND(msp.monthly_price::numeric, 2) = ROUND(o.subtotal::numeric, 2)
WHERE o.status = 'delivered'
  AND o.user_id IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM milk_subscriptions ms
    WHERE ms.customer_id = o.user_id AND ms.status = 'active'
  )
ORDER BY o.created_at DESC
LIMIT 1;
