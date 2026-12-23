# Incidents

## Setup: `npm test` failed with MODULE_NOT_FOUND

## How I found it:
    Found it when I try to run the test cases.

## Cause: 
    Newer Node version expects different pattern so changed it in package.json

Earlier: "test": "node --test test/"

## Fix: 
    Later : "test": "node --test test/*.test.js",


## Problem 5: notes show up empty after the migration

**How I found it:** 
After reading the 003_notes_content.sql
**Cause:** 
UPDATE notes SET content = body WHERE content IS NOT NULL;
When this line ran, the content column was empty in every row, so it copied no rows.
**Fix:** 
create new file 004_backfill_note_content.sql because 003 is on live so it will never run again so this choice was used

**Test:** test/notes-migration.test.js


## Problem 6: duplicate leads and thank-you emails

**How I found it:** I read the POST /api/leads route in server/app.js and saw that server saved submission id but never checks whether it is repeated or not.

**Cause:** When a user taps Send twice, the server saves two leads and sends two emails because nothing is checked whether it is duplicated or not.

**Fix:** The database now allows each submission_id only once. The email is sent only when id is unique.

**Test:** test/duplicate-leads.test.js