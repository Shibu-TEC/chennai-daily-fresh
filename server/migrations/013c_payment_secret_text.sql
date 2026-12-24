-- Encrypted Razorpay secrets are ~1600 characters; widen the column created by 013b (was varchar(100)).
ALTER TABLE payment_settings ALTER COLUMN razorpay_key_secret TYPE TEXT;
