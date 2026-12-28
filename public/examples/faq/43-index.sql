-- Run after Day 42 in a fresh connection to the pgvector practice database.
-- Only temporary tables are created. Keep the three real FAQ rows intact.
BEGIN;
SELECT passage_id FROM faq_vector WHERE encoder = 'hand-v1'
ORDER BY embedding <=> '[4,0,3]'::vector, passage_id LIMIT 1; -- P

SELECT setseed(0.43);
CREATE TEMP TABLE corpus ON COMMIT DROP AS
SELECT i AS id, array_agg((random() - 0.5)::real ORDER BY j)::vector(64) AS v
FROM generate_series(1,10020) i CROSS JOIN generate_series(1,64) j
GROUP BY i ORDER BY i;
CREATE TEMP TABLE probes ON COMMIT DROP AS SELECT * FROM corpus WHERE id > 10000;
DELETE FROM corpus WHERE id > 10000;
ANALYZE corpus;
CREATE TEMP TABLE runs (
    mode text, qid int, ids int[], ms double precision,
    PRIMARY KEY (mode, qid), CHECK (cardinality(ids) = 10)
) ON COMMIT DROP;
CREATE TEMP TABLE build (ms double precision) ON COMMIT DROP;

-- Time the same ranking query before and after building the index.
-- The ANN candidate list is ordered by distance only so the index can be used.
DO $$
DECLARE
    q record;
    setting int;
    started timestamptz;
    hits int[];
    elapsed double precision;
    plan json;
    stmt text := 'SELECT id FROM corpus ORDER BY v <=> $1 LIMIT 10';
BEGIN
    FOREACH setting IN ARRAY ARRAY[0, 10, 80] LOOP
        IF setting = 10 THEN
            started := clock_timestamp();
            CREATE INDEX corpus_hnsw ON corpus USING hnsw (v vector_cosine_ops);
            INSERT INTO build VALUES (1000 * extract(epoch FROM clock_timestamp() - started));
        END IF;
        IF setting > 0 THEN
            PERFORM set_config('hnsw.ef_search', setting::text, true);
        END IF;
        FOR q IN SELECT * FROM probes ORDER BY id LOOP
            EXECUTE 'EXPLAIN (FORMAT JSON) ' || stmt INTO plan USING q.v;
            IF (plan::text LIKE '%corpus_hnsw%') IS DISTINCT FROM (setting > 0) THEN
                RAISE EXCEPTION 'Unexpected plan: %', plan;
            END IF;
            started := clock_timestamp();
            EXECUTE 'SELECT ARRAY(' || stmt || ')' INTO hits USING q.v;
            elapsed := 1000 * extract(epoch FROM clock_timestamp() - started);
            INSERT INTO runs VALUES (CASE WHEN setting = 0 THEN 'exact'
                ELSE 'ef=' || setting END, q.id, hits, elapsed);
        END LOOP;
    END LOOP;
END $$;

EXPLAIN (ANALYZE, COSTS OFF)
SELECT id FROM corpus ORDER BY v <=> (SELECT v FROM probes WHERE id = 10001) LIMIT 10;

-- An exact ID recovered counts once. This measures index agreement, not relevance.
SELECT r.mode, count(*) AS queries,
    round(avg((SELECT count(*) FROM unnest(r.ids) AS hit WHERE hit = ANY(e.ids)) / 10.0), 3) AS recall_at_10,
    round(avg(r.ms)::numeric, 3) AS mean_query_ms,
    CASE WHEN r.mode <> 'exact' THEN (SELECT round(ms::numeric, 2) FROM build) END AS build_ms
FROM runs r JOIN runs e ON e.qid = r.qid AND e.mode = 'exact'
GROUP BY r.mode ORDER BY r.mode;
COMMIT;
