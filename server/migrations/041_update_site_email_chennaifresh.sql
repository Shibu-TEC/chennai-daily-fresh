-- Update site support/contact email to match chennaifresh.in
UPDATE site_settings
SET value = 'support@chennaifresh.in'
WHERE key IN ('support_email', 'contact_email', 'email')
  AND (value LIKE '%chennaidailyfresh.in%' OR value LIKE '%thevillagefreshmeat.in%');
