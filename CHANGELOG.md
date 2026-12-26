# RuleSplit changelog

## 27 December 2026 · ConstructEd submission preparation

- **First impression.** The README now connects Zip’s full mark to ConstructEd’s premise, gives the historical Melbourne sample and shows the invented worksheet audit. Grades 5–6 remain the core audience, with older learners revisiting place value included.
- **Teaching and evaluation.** A ten-minute classroom guide is separate from the supervised pilot. Relative session timing replaces old calendar dates. Consent and assent text are unchanged. Engineering checks and planned studies are distinguished throughout.
- **Submission.** The Devpost draft uses six form fields and keeps the research links and Codex disclosure. Fractions are a future question only. No learner or public worksheet results have been collected.
- **Interaction.** Prediction buttons start equally weighted and reset when a digit is chosen. The lesson ends with Check, while Transfer remains in the navigation. Results and the footer shortcuts now follow their respective control styles.
- **Verification.** Browser tests check the prediction state, lesson labels and controls. The 12 refreshed screenshots show the current UI at desktop and phone widths, including a labelled sample score.
- **Hosting.** A GitHub Actions workflow publishes only `site/dist/` on pushes to `main` after Pages is configured for Actions. The two ChatGPT Sites links remain available pending confirmation of the Pages URL.

## 23 December 2026 · Decimal lab and evaluation tools

The original static site and Git history were backed up before editing. The numeric engine now supports three decimal places. The original two-place arithmetic audit remains available from Evidence.

1. **Transfer.** Two parallel eight-pair sets separate choices and shuffled reasons. Six item patterns make the scoring rule inspectable. The example is a scripted run through the real scorer.
2. **Quiz audit.** The browser and tools/audit.js share parsing, votes, coverage, counts and replacement search. This lets teachers see gaps in an actual worksheet.
3. **Prediction.** Record the forecast before revealing the new comparison. Three optional hints end in an explicit spoiler.
4. **Proof.** Add trailing zeros, count shaded units, position both markers and compare. Proof lab also supports tenths and thousandths.
5. **Repair.** Choose a new rule and inspect its successes and failures on eight cases. Both valid rules pass and each shortcut fails.
6. **Quick Check.** Three original 12-item forms and a seeded noise test show why labels are for screening only.
7. **Detective.** Identify a hidden robot and see the computed two-probe solution. One probe has only three possible replies for four suspects.
8. **Results.** The tab holds events in memory. Copy JSON under a random facilitator code. The local summary merges repeat exports and excludes samples.
9. **Access.** Native controls, focus styles, status feedback, printed labels, reduced motion, typed alternatives to sliders and two tested viewport sizes. An offline copy and a secondary hostname support demos.
10. **Scope.** The shared rules are data-driven. Fractions were deferred to protect decimal validation and pilot time.

### Reproduction

- `node tests/rules.cjs` runs the retained original two-place engine checks.
- `node tests/engine.cjs` exercises scoring, rule predictions, repairs, hand-scored worksheets, probe separation, form balance and simulation.
- `node tests/browser.cjs --shots` exercises real controls, including keyboard activation, retries, mobile width, the sample, all three forms and export deduplication. The original three-item UI test was replaced because Transfer now has eight items.
- `node tools/audit.js tests/invented.txt` is synthetic. Real worksheet and learner results remain blank.
