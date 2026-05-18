CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    customer_name VARCHAR(100),
    product_name VARCHAR(100),
    status VARCHAR(20),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE OR REPLACE FUNCTION notify_order_change()
RETURNS trigger AS $$
DECLARE
    payload JSON;
BEGIN

    IF TG_OP = 'DELETE' THEN

        payload = json_build_object(
            'operation', TG_OP,
            'data', row_to_json(OLD),
            'timestamp', NOW()
        );

    ELSE

        payload = json_build_object(
            'operation', TG_OP,
            'data', row_to_json(NEW),
            'timestamp', NOW()
        );

    END IF;

    PERFORM pg_notify(
        'orders_channel',
        payload::text
    );

    IF TG_OP = 'DELETE' THEN
        RETURN OLD;
    ELSE
        RETURN NEW;
    END IF;

END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER orders_change_trigger
AFTER INSERT OR UPDATE OR DELETE
ON orders
FOR EACH ROW
EXECUTE FUNCTION notify_order_change();