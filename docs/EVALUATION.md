# RuleSplit pilot • facilitator copy

**Status** — Engineering checks passed and this pilot is ready. No learner data has been collected, so there is no claim of learning gains.

Grades 5–6 are the core audience. These shortcuts are documented into secondary school, so older learners revisiting place value are in scope too. Invite 3–6 volunteers aged roughly 9–16 who can read tenths and hundredths. Use a trusted adult facilitator and follow school rules. A learner who already compares decimals comfortably may still explain why a shortcut fails.

## Why include older learners?

The [1998 study, Tables 3–4 and Figure 1](https://www2.merga.net.au/documents/RP_Steinle_Stacey_1998.pdf#page=5) covers Grades 5–10 and documents length-based thinking into secondary school. [Stacey and Steinle's follow-up](https://www2.merga.net.au/documents/RP_Stacey_Steinle_1999.pdf) found some patterns persisted across a year. The [Melbourne incidence page](https://extranet.education.unimelb.edu.au/SME/TNMY/Decimals/Decimals/tests/incidenc.htm) returned an access block during verification. The primary papers above support the age rationale. Neither establishes current local prevalence.

Use only the original RuleSplit checks. The [Melbourne test page](https://extranet.education.unimelb.edu.au/SME/TNMY/Decimals/Decimals/tests/comptest.htm) was inaccessible and its reuse terms remain unverified. If an adult later confirms permitted use, administer its official Quick Test separately using its own instructions, after day two. Keep its items out of the repo, app, video and reports. Never pool its results with RuleSplit.

## Proposed session schedule

- **Before the visit** — confirm facilitation and permission, prepare offline devices and assign random codes like L391. Practise in a separate session and clear it.
- **First visit** — meet individually for 20 minutes. Confirm a time for the next-day visit.
- **Follow-up** — repeat a 3–5 minute check after roughly 24 hours. Record the actual delay. Analyze the paired results after follow-up.
- If nobody consents, keep the results empty. A pilot is optional.

## Messages to adapt

**Recruiting message to a guardian**

Would your child like to try a short decimal puzzle for my education project? An adult will supervise a 20-minute activity and a brief check the next day. This is voluntary and has no effect on grades. I am looking for confusing parts of the activity. We will make no recordings and share only anonymous totals with your permission. Please contact the facilitator privately if interested.

**Guardian permission**

I understand that my child will compare numbers, test rules and describe their thinking. A mistake may feel frustrating. Breaks, skipping and stopping are always allowed. The facilitator will save a random code, task choices, hints, timing and scored observations locally. No name, contact details, photo, audio or video will appear in these files. I can ask the facilitator to delete our entry by code before aggregation. Only anonymous group summaries may be used in the hackathon. Local raw results will be deleted after analysis by ______. I have the facilitator’s contact ______. I agree to participation ☐ yes ☐ no. I agree to anonymous aggregate reporting ☐ yes ☐ no. Guardian signature ______ Date ______. Keep this sheet separately.

**Child assent, spoken**

I’m testing the activity. You can make mistakes, skip anything or stop at any time. I’ll save which choices you made and how long things took under a made-up code. Is it OK to try? Is it OK to use your answers in a group total? Record yes or no privately. Stop without both required permissions. Respect a later change of mind.

## Twenty-minute visit

|Minutes|Facilitator action and script|
|---|---|
|0–1|Confirm permission. Use a fresh offline tab. In Results enter an unused L plus 3–6 digits, then Close. “Try this in your own way. You can stop whenever you like.”|
|1–4|Quick Check A. “Choose the greater number, or Equal.” No examples, corrections or hints. Leave the facilitator summary closed. Ask “How did you decide on that last pair?” Record a rubric code only.|
|4–16|Start the lesson. “Change one digit so the robots disagree. Predict first. Use the pictures to prove your choice. Repair Zip, then try the new pairs.” Use the two challenges, padding, counts, lines, repair and Transfer. For a reading barrier, read text verbatim. Only assist with controls and tally help. Leave sample, audit and detective closed. If time runs out, record the unfinished stage and proceed.|
|16–19|Quick Check B, same neutral instruction and no feedback. Ask for the last-pair reason again.|
|19–20|“Make a new example where counting digits would fail. Explain why.” Ask what was confusing. Copy Results as JSON. Confirm the code and check the saved file before clearing the session.|

**Next day** — start a fresh tab and reuse the same code. Give Quick Check C without further instruction. Repeat the last-pair and new-example questions. Copy JSON. Debrief after collecting answers. Do not run a missed form just to fill a blank.

**Scoring spoken answers** — for the explanation, score 1 for comparing aligned places or converting to the same unit with a correct conclusion, 0 for a length slogan, wrong unit or unsupported answer. For a new example, require an original strictly shorter-but-greater pair and valid reasoning. Mark skipped or missing separately. Ask a second adult to score independently when possible, and report differences.

## Analysis and privacy

Use the local app at site/dist/index.html. Use plain text JSON files outside this repo in a private, unsynced folder. Separate signed consent from codes. Do not paste exports into chat, cloud tools or the submission. The app uses memory only. Refreshing loses the current session. Clear between learners. For private tab use on hosted Sites, the hosting provider still receives ordinary page requests.

From the RuleSplit folder run `node tools/summarize.js "D:\Private\L391-day1.json" "D:\Private\L391-day2.json"` using actual paths. A second file from the same session is deduplicated by event ID. Distinct attempts remain visible. Use first completed forms and flag repeats and attrition. Exclude scripted samples. Inspect itemMs for response times, including pauses. The two transfer scores are measured only during the lesson.

Primary outcome is each learner’s C minus A correct answers out of 12. Secondary outcomes are B minus A, label changes, valid explanations, successful new examples, help, elapsed time and incomplete steps. Describe individual trajectories privately and share aggregate counts and ranges only. No inferential tests or causal gain claims. Forms share the specified tie item and question mix, but their difficulty has not been equated. Practice, explanation prompts, identical tie recognition, ceiling effects, noise, age, self-selection and adult help could all change scores. A later counterbalanced classroom study should include an equal-time paper comparison and an unfamiliar one-week assessment.

## Private template • leave blank until measured

|Code|A score / label|B score / label|C score / label|B−A|C−A|Reason A/B/C|New pair B/C|Quiz /8|Understanding /8|Lucky|Hints / help|Time / missing|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | | |

Invited ____ · consented ____ · completed A/B/C ____ · actual delay ____ · improved / unchanged / declined ____ · explanation counts ____ · confusion themes ____ · revision ____.

## Engineering calibration, separate from the pilot

Twelve items per form use 5 longer wins, 5 shorter wins, 1 same-length control and 1 equivalent pair. Place value agreement ≥11 takes precedence, then Zip or Mox agreement ≥10, otherwise mixed. Expert-like answers do not prove reasoning. A whole-number strategy may imitate another profile.

Run `node tests/engine.cjs`. Seed 20261223, three forms, three generating rules, 1,000 simulations per rule per form at each noise level. Independently replace each answer with a uniformly chosen different answer at the stated rate. Count any label other than the generating label, including mixed, as a miss.

|Noise|Misses / 9,000|Rate|Place value misses / 3,000|Zip|Mox|
|---|---|---|---|---|---|
|0%|0|0%|0|0|0|
|10%|1,659|18.43%|1,026|311|322|
|20%|4,870|54.11%|2,149|1,346|1,375|

The cutoffs are especially sensitive to slips by accurate respondents. These simulations cannot establish diagnostic validity or learning.
