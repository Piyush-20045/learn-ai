-- Exhaustively score the three hand-v1 passages for each query.
WITH queries(label, embedding) AS (
    VALUES ('Q1', '[4,0,3]'::vector(3)),
           ('Q2', '[0,5,0]'::vector(3)),
           ('Q3', '[5,0,1]'::vector(3)),
           ('Q4', '[3,0,4]'::vector(3)),
           ('tie', '[1,1,1]'::vector(3))
)
SELECT q.label, hit.passage_id, hit.distance
FROM queries q CROSS JOIN LATERAL (
    SELECT passage_id, embedding <=> q.embedding AS distance
    FROM faq_vector
    WHERE encoder = 'hand-v1'
    ORDER BY distance, passage_id COLLATE "C"
    LIMIT 3
) hit
ORDER BY q.label, hit.distance, hit.passage_id COLLATE "C";
