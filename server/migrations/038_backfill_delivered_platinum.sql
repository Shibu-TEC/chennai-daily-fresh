-- Backfill active Platinum subscription for delivered order CDF91955395 (or matching delivered membership order) if no active plan exists yet
INSERT INTO customer_subscriptions (customer_id, plan_id, start_date, end_date, status, amount_paid, payment_method, payment_reference, payment_status, admin_notes)
SELECT o.user_id, sp.id, NOW(), NOW() + (COALESCE(sp.duration_months, 3) * INTERVAL '1 month'), 'active', sp.price, COALESCE(o.payment_method, 'cod'), o.order_number, 'success', 'Activated from delivered order #' || o.order_number
FROM orders o
JOIN subscription_plans sp ON sp.is_active = true AND ROUND(sp.price::numeric, 2) = ROUND(o.subtotal::numeric, 2)
WHERE o.status = 'delivered'
  AND o.user_id IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM customer_subscriptions cs
    WHERE cs.customer_id = o.user_id AND cs.status = 'active' AND cs.end_date > NOW()
  )
ORDER BY o.created_at DESC
LIMIT 1;
