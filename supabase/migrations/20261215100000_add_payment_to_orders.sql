ALTER TABLE orders
    ADD COLUMN IF NOT EXISTS payment_method VARCHAR(10) NOT NULL DEFAULT 'COD',
    ADD COLUMN IF NOT EXISTS payment_status VARCHAR(10) NOT NULL DEFAULT 'UNPAID';

ALTER TABLE orders
    ADD CONSTRAINT ck_orders_payment_method
        CHECK (payment_method IN ('COD', 'WALLET')),
    ADD CONSTRAINT ck_orders_payment_status
        CHECK (payment_status IN ('UNPAID', 'PAID', 'REFUNDED'));
