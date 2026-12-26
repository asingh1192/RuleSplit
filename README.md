# RuleSplit

RuleSplit helps learners test their reasoning and teachers check whether a quiz can distinguish a shortcut from a sound rule.

[Try RuleSplit](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/) · [Backup demo](https://rulesplit-backup-lab.humanebead1024.chatgpt.site/) · [Project story](docs/WRITEUP.md) · [Teacher guide](docs/TEACHERS.md) · [Pilot protocol](docs/EVALUATION.md)

<!-- TODO: After the owner confirms the GitHub Pages deployment is live, make the verified URL the primary demo link here and in the lesson links. Keep both ChatGPT Sites links as mirrors. -->

Zip and Pip both choose **0.62** over **0.4**. Zip counts decimal places. Pip compares place values. Change **0.62** to **0.32** and only Pip gets it right.

Grades 5–6 are the core audience. Older learners revisiting place value are in scope too.

## Why decimals first?

In [Steinle and Stacey’s 1997 Melbourne study](https://www2.merga.net.au/documents/RP_Steinle_Stacey_1998.pdf#page=5), about 13% of the 2,517 students in Grades 5–10 tended to pick the longer decimal and another 13% the shorter. Those figures describe that historical sample only.
Place value supports work with fractions, percentages and later algebra. These shortcuts can [persist into secondary school](https://www2.merga.net.au/documents/RP_Stacey_Steinle_1999.pdf) and go unnoticed when a quiz rewards them.

These well-documented shortcuts are precise enough to model as robots following fixed rules. Learners design a question that splits the robots and prove the answer with equal-sized pieces. Teachers audit the quiz itself to find questions a shortcut can ace.

[![RuleSplit lesson showing Zip and Pip both choosing 0.62 and the learner's editable tenths digit](docs/screenshots/start-1280.png)](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/)

RuleSplit runs in a browser without an account, a backend or an API key.

## Try it in one minute

1. Open the [lesson](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/). Choose **3** to change **0.62** into **0.32**, then predict **DISAGREE**.
2. Add a trailing zero to **0.4**. Count **40** and **32** hundredths, place both markers and choose the greater amount.
3. Try the opposite shortcut with Mox. Then **Repair Zip** by choosing a rule and inspecting its eight test cases.

For a quicker tour, choose **Try a sample** and then **Sample score reveal**. The invented responses score **8/8** for choosing the correct value and **5/8** for pairing that choice with a valid reason. Each lucky answer gets a counterexample.

| Build a proof | Check the reasoning |
| --- | --- |
| ![Shaded grids used to compare hundredths](docs/screenshots/proof-1280.png) | ![Scripted example showing the gap between correct choices and valid reasons](docs/screenshots/transfer-1280.png) |

## Explore the lab

| Mode | What to try |
| --- | --- |
| **Proof lab** | Compare tenths, hundredths or thousandths with grids and a number line. |
| **Repair Zip** | Test six possible rules. Find the pairs that break each shortcut. |
| **Transfer** | Complete eight fresh pairs. Pick an answer first, then choose a reason from a shuffled list. |
| **Detective** | Identify a hidden robot. Can you distinguish all four rules with two comparisons? |
| **Quiz audit** | Paste comparison pairs, inspect each robot’s score and find replacement items that separate their rules. |
| **Quick Check** | Use three 12-item forms before the lesson, afterward and the next day. See the [pilot protocol](docs/EVALUATION.md). |

### Can a shortcut ace your worksheet?

Open **Quiz audit** and select **Load invented quiz**, or paste one pair per line.

```text
0.4 vs 0.62
0.4, 0.32
0.3 vs 0.30
0.9 vs 0.09
```

All four robots compare whole parts first. **Zip** prefers more decimal places. **Mox** prefers fewer. Both fall back to place value on equal lengths. **Nub** reads the fractional digits as an integer, so 0.09 and 0.9 tie for Nub. **Pip** uses place value. If all four agree, that item alone cannot distinguish these strategies.

![Quiz audit showing robot scores, highlighted rows where all four agree and suggested replacement pairs for an invented quiz](docs/screenshots/audit-1280.png)

[Read the worksheet study method](docs/AUDIT.md)

## Run locally

```sh
git clone https://github.com/asingh1192/RuleSplit.git
cd RuleSplit
```

Open [site/dist/index.html](site/dist/index.html) from the cloned folder in a browser. There is no build or dependency installation. To serve the files over HTTP instead, run the following with Python 3 and open [localhost:8080](http://localhost:8080/).

```sh
python -m http.server 8080 --bind 127.0.0.1 --directory site/dist
```

For static hosting, publish the contents of `site/dist/` with `index.html` at the root. The [Pages workflow](.github/workflows/pages.yml) publishes that folder on pushes to `main` once **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**. The two demo links above use ChatGPT Sites. The local copy works fully offline.

## Test and inspect

Use Node.js 22 or newer. The scripts use built-in modules.

```sh
node tests/rules.cjs
node tests/engine.cjs
node tools/audit.js tests/invented.txt
```

The [engine tests](tests/engine.cjs) check six rules on 1,232,100 ordered pairs against independent integer calculations. They also exercise the reason classifier, robot repairs, worksheet parsing, probe selection and noisy simulated responses. The invented worksheet should produce scores of 3/6 for Zip, 4/6 for Mox, 3/6 for Nub and 6/6 for Pip.

The optional browser suite uses Microsoft Edge at its default Windows installation path. It loads the app in an isolated profile and exercises the controls offline at 1280 and 375 CSS pixels.

```sh
node tests/browser.cjs
node tests/browser.cjs --shots
node tests/browser.cjs --live
node tests/browser.cjs --mirror
```

The `--shots` option refreshes the PNGs in [docs/screenshots](docs/screenshots/). The two hosted checks require internet access for the initial load.

## Evidence and privacy

**Engineering checks passed and the pilot is ready.** No learner data has been collected, so we make no claim of learning gains. The [public worksheet study](docs/AUDIT.md) is also pending.

The understanding score counts correct choices paired with a valid selected reason. Choosing a reason tests recognition. A learner may guess, change strategies or explain a different way aloud. Quick Check is a screening aid. The [pilot protocol](docs/EVALUATION.md) reports simulation results separately.

For a supervised session, assign a random code such as `L391` under **Results**. Copy the JSON before leaving the tab. Save it outside the repository, reuse the code for follow-up and clear the session between learners. The app keeps responses in memory and has no analytics or automatic uploads. For a fully disconnected session, use the local files.

```sh
node tools/summarize.js ../private/day-one.json ../private/next-day.json
```

The [summary tool](tools/summarize.js) groups events by learner code, skips labelled samples and deduplicates repeated exports from the same session. Never commit real responses or consent forms.

## What's next

Future work includes a classroom pilot and exploring whether the same pattern could expose misconceptions about fractions, negative numbers and exponent rules. The current app covers decimals only.

## Project map

- [Rule engine](site/dist/engine.js) preserves printed precision and compares integer thousandths. It accepts nonnegative inputs with up to nine whole digits and three fractional digits.
- [Lesson interface](site/dist/lab.js) handles the activities, feedback and in-memory event log. The original two-place checks remain available on the [evidence page](site/dist/audit.html).
- [Tests](tests/) and [local tools](tools/) cover verification, batch worksheet audits and session summaries.
- [Project story](docs/WRITEUP.md), [demo script](docs/VIDEO.md) and [changelog](CHANGELOG.md) cover the design, evidence and development history.

Built for ConstructEd 2026 with HTML, CSS, JavaScript and SVG. OpenAI Codex assisted with research, design, code, testing and writing. The robots follow deterministic rules without runtime AI.

## License

RuleSplit is available under the [MIT License](LICENSE).
