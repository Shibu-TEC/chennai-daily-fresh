-- Activate any pending subscriptions/packages for customers whose orders are already delivered
UPDATE customer_subscriptions cs
SET status = 'active',
    payment_status = 'success',
    start_date = COALESCE(start_date, NOW()),
    end_date = NOW() + INTERVAL '1 month' * COALESCE((SELECT duration_months FROM subscription_plans WHERE id = cs.plan_id), 1),
    updated_at = NOW()
WHERE cs.status = 'pending'
  AND EXISTS (SELECT 1 FROM orders o WHERE o.user_id = cs.customer_id AND o.status = 'delivered');

UPDATE milk_subscriptions ms
SET status = 'active',
    payment_status = 'success',
    start_date = COALESCE(start_date, CURRENT_DATE),
    updated_at = NOW()
WHERE ms.status = 'pending'
  AND EXISTS (SELECT 1 FROM orders o WHERE o.user_id = ms.customer_id AND o.status = 'delivered');

UPDATE package_purchases pp
SET status = 'active'
WHERE pp.status = 'pending'
  AND EXISTS (SELECT 1 FROM orders o WHERE o.user_id = pp.customer_id AND o.status = 'delivered');
