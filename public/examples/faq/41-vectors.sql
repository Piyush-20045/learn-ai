-- Continue in the Day 40 practice database. Use hand-v1 coordinates only.
BEGIN;
CREATE EXTENSION IF NOT EXISTS vector;
CREATE TABLE faq_vector (
    passage_id text PRIMARY KEY REFERENCES passage(id),
    encoder text NOT NULL CHECK (encoder = 'hand-v1'),
    embedding vector(3) NOT NULL CHECK (vector_norm(embedding) > 0)
);
INSERT INTO faq_vector VALUES
    ('P', 'hand-v1', '[1,0,0]'),
    ('R', 'hand-v1', '[0,1,0]'),
    ('O', 'hand-v1', '[0,0,1]');
COMMIT;
SELECT passage_id, vector_dims(embedding) FROM faq_vector ORDER BY passage_id;
