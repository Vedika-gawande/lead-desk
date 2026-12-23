-- Keep old repeated leads, but clear their repeated ID so the rule below can be added.
UPDATE leads SET submission_id = NULL
WHERE id NOT IN (SELECT MIN(id) FROM leads GROUP BY submission_id);

CREATE UNIQUE INDEX leads_submission_id ON leads (submission_id);