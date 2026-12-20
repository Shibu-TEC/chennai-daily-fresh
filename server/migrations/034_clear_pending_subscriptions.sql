-- Clear old test pending veggie box and premium subscriptions
DELETE FROM milk_subscriptions WHERE status = 'pending';
DELETE FROM customer_subscriptions WHERE status = 'pending';
