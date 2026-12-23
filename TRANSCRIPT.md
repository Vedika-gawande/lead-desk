

## Initial conversation
hello, I had applied for software developer intern at marketing mojito. For which an assessment is given to me for which i have to solve and send them within specified time. For the assessment project is given called lead desk in which i had to found why app miss behaves fix it and identify its cause and explain. for which git repo is provided with readme for installation and tech stack . Teck stack are React,Node.js,sqlite database and some reported problems are given for each problem find the cause and fix it. add the test cases before and after means firstly fail cases and then passed cases. make entry in incidents.md. so for each problem first help me to understand issue ,solve it and identify the cause of each issue. Here are list of issues 1 
"Leads that come in late at night are missing from the next
morning's summary."
2 
"The Leads today counter sometimes drops back to zero on the
live site. It works fine on the developer's laptop."
3 
"The leads list takes several seconds to load now that we have a
few hundred leads."
4 
"A sales manager says she can see leads that belong to the
Accounts team."
5 
"After the latest database migration, the notes on every lead
show up empty."
6 
"Some people get our thank-you message twice, and their lead
shows up twice in the list."

## Project setup

I have cloned the repository and tried to push my changes, but I am getting a repository not found error.



Check the remote URL using `git remote -v`. It may still be pointing to the original repository. You need to fork the repository and set your own repository as the remote.



I checked it. The remote was pointing to the original repository. I had not forked it properly.



Create your own fork and update the remote URL. Then try pushing again.


Now I am getting an error when running npm test. It says MODULE_NOT_FOUND.


Check the test script in package.json. The command may be trying to execute the test directory instead of the individual test files.


The test script is using the test folder directly.


Change the script to:

`node --test test/*.test.js`

This will allow Node.js to run the test files.

---

## Problem 5 - Notes migration

I am starting with the notes migration issue. Some old notes are not appearing after migration. Please check the migration code and tell me why this is happening.

The migration is checking whether the content field is empty before copying the old note text. Some existing records have empty content fields, so the old text is not being copied.

We need to handle these records also.


So the problem is that the old text is not copied when content is empty?


Yes. We need to update the migration so that old text is copied when the content field is empty.


What should I change?


Add a new migration to handle these existing records. Also update the seed data so the test data covers this case.


I applied the changes. The test was failing before and now it is passing.


Good. The new migration is handling the empty content case.

---

## Problem 6 - Duplicate leads

Now I am checking the duplicate leads issue. The same lead submission should not create multiple records or send multiple emails.

Please check the existing implementation.


The application needs to identify whether a submission has already been processed. We can use a submission_id to identify repeated submissions.

If the same ID is received again, the application should not create another lead or send another email.


So every time the same submission comes again, it should be ignored?


Yes. Only a new submission should create a lead and trigger the email.


I applied the suggested changes. What should I check now?


Check that a new submission creates a lead and sends an email, while repeating the same submission does not create another lead or send another email.

---

## Problem 4 - Manager access



Now I am checking the manager access issue. Managers should only see leads from their own team, but currently they can see leads from other teams.

Please check the access.js file.


The problem is in the role and team condition. The current logic is allowing managers to access leads outside their team.

We need to apply the team restriction to managers.



I changed the condition, but I am also checking whether users can open a lead directly and add a note.



That is also important. Permission checking should happen when opening a lead and adding a note, not only when displaying the lead list.


Some changes were placed in the wrong location. Please check the code again.



Move the permission check to the correct part of the route and make sure both opening a lead and adding a note check the user's access.


I corrected the changes. I will test admin and manager access.

---

## Problem 1 - Daily digest



Now I am checking why late-night leads are missing from the daily digest.



The issue is related to the time zone. The server uses UTC, but the expected daily reporting time is IST.

IST is UTC +05:30.

The daily date boundary needs to be calculated using the correct time zone.


So the leads are going into the wrong day's summary because of UTC?



Yes. The start of the daily period should use the IST offset so that the correct leads are included.

I applied the change. Please check whether the calculation is correct.

---

## Problem 2 - Leads Today counter



The Leads Today counter is also showing zero in some situations. Please check how it is calculated.


The counter is stored in application memory. If the application has multiple running instances, each instance can have a different memory value.

The count should be calculated from the database instead.



Why is database counting better here?



Because all application instances can query the same database. The count will not depend on which instance handled the request.



I updated the code to calculate the count from the database using the start of the current IST day.


That is the correct direction. Check the query and test the count with leads created on different days.

---

## Problem 3 - Slow leads list

The leads list is taking too much time to load. Please check the queries.


The application is making extra database queries for each lead. This creates unnecessary work when there are many leads.

We should reduce the repeated queries and fetch the required data more efficiently.



There are around 300 leads and it takes about 6 seconds.



We can improve this by reducing the number of queries and adding an index for the notes lookup.


I applied the suggested changes. Please check if the updated query is doing the same work without making unnecessary requests.


The main goal is to fetch the list efficiently and avoid repeated database queries for every lead.

---

## Browser testing and member access issue


I have applied the fixes and started checking the application in the browser.

The dashboard is opening. Creating a lead and adding a note are also working.

But when I check member access, I am getting Request failed (500).



We need to check the member access logic. It looks like the earlier changes may have removed or affected the member rule in access.js.



Admin and manager are working, but members are not. Please check the file and tell me what is missing.


The member access rule needs to be restored. We should also add a test for member access so that this case is covered.



I applied the corrected file and added the test. I am checking the application again.



Check the member flow in the browser as well as the automated tests. Both are important.

---

## Final checking



I have completed the fixes and checked the main application flows. I also worked on INCIDENTS.md to explain the issues.



Before submitting, check that the code changes, tests and incident descriptions match each other. Also make sure that you do not report a test or browser check as successful unless you actually ran it.



I will check the final files and make sure the assessment changes are saved in my repository.