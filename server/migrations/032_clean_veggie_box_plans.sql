-- Replace leftover milk subscription plan name/description with Veggie Box
UPDATE milk_subscription_plans
SET name = 'Daily Fresh Veggie Box',
    description = 'Fresh farm vegetables & greens delivered to your door every morning'
WHERE name ILIKE '%milk%' OR description ILIKE '%cow milk%';
