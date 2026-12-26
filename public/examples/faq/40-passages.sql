-- Run once in an empty practice database.
BEGIN;
CREATE TABLE document (
    source_id text PRIMARY KEY,
    revision text NOT NULL
);
CREATE TABLE passage (
    id text PRIMARY KEY,
    source_id text NOT NULL REFERENCES document(source_id),
    body text NOT NULL
);
INSERT INTO document VALUES ('shop-faq', 'shop-v1');
INSERT INTO passage VALUES
    ('P', 'shop-faq', 'Pickup location? Collect at Café Luna.'),
    ('R', 'shop-faq', 'Refund timeline? Money returns within five days.'),
    ('O', 'shop-faq', 'Order status? Track the parcel in your account.');
COMMIT;
SELECT p.id, d.revision, p.body FROM passage p
JOIN document d ON d.source_id = p.source_id WHERE p.id = 'P';
