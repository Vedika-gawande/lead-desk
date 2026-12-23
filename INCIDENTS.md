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

## Problem 4: sales manager can see Accounts leads

**How I found it:** I read server/lib/access.js and saw that the || condition gave both roles full access. I also saw that opening a lead or adding a note did not check the user's team.

**Cause:** Manager and admin got the same access. Also, opening a lead or adding a note had no permission check.

**Fix:** A manager now sees only the leads in their own team. Opening a lead or adding a note now checks the team first.

**Test:** test/lead-access.test.js

## Problem 1: late-night leads missing from the morning summary

**How I found it:** I read server/lib/digest.js and saw that `end` had +05:30 but `start` did not.

**Cause:** The live server (AWS Lambda) uses UTC, not Indian time. So the summary started at 5:30 AM IST and missed leads from midnight to 5:30 AM.

**Fix:** Added +05:30 to the `start` time in server/lib/digest.js.

**Test:** test/digest.test.js

## Problem 2: "Leads today" counter drops back to zero

**How I found it:** I read server/app.js and saw that the count was stored in app memory.

**Cause:** It worked on the laptop because it has one copy of app. The live site has many copies ,each with its own count , and a new copy start at zero.

**Fix:** The count now comes from the database, starting at midnight IST.

**Test:** test/stats.test.js

## Problem 3: leads list takes several seconds to load

**How I found it:** I read the GET /api/leads route and saw database queries inside a loop over the leads.

**Cause:** For every lead, the app asked the database two more questions (owner name and note count). Each query takes about 10 ms, so 300 leads took about 6 seconds.

**Fix:** One query now returns the leads with their owner names and note counts. I also added an index on notes.lead_id.

**Test:** test/lead-list.test.js