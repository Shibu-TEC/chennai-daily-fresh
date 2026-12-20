-- Remove duplicate subscription plans and milk plans.
-- Earlier seed inserts ran on every server start and added a new copy each time.
-- For each name we keep the lowest id, move any subscriptions onto it, then delete the copies.
-- Safe to re-run: with no duplicates left, every statement does nothing.

UPDATE customer_subscriptions cs
   SET plan_id = keep.keep_id
  FROM subscription_plans dup
  JOIN (SELECT name, MIN(id) AS keep_id FROM subscription_plans GROUP BY name) keep ON keep.name = dup.name
 WHERE cs.plan_id = dup.id AND dup.id <> keep.keep_id;

DELETE FROM subscription_plans a
 USING subscription_plans b
 WHERE a.name = b.name AND a.id > b.id;

UPDATE milk_subscriptions ms
   SET plan_id = keep.keep_id
  FROM milk_subscription_plans dup
  JOIN (SELECT name, MIN(id) AS keep_id FROM milk_subscription_plans GROUP BY name) keep ON keep.name = dup.name
 WHERE ms.plan_id = dup.id AND dup.id <> keep.keep_id;

DELETE FROM milk_subscription_plans a
 USING milk_subscription_plans b
 WHERE a.name = b.name AND a.id > b.id;
