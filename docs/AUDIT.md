# Worksheet audit • planned observational study

**Question** — On publicly available decimal comparisons, how often can a specified shortcut look correct? A worksheet that fails to distinguish these four rules can still serve other goals, such as fluency. This audit measures rule coverage, never the prevalence of learner misconceptions.

## Freeze the plan before browsing

Target 12 distinct free English-language worksheets or quizzes, acceptable range 10–15. Use a signed-out browser and record date, search engine and result order. Search “decimal comparison tenths hundredths worksheet”, “compare decimals to thousandths worksheet” and “grade 5 compare decimals quiz”. Rotate queries. Take the first four eligible distinct results per query. Record skipped URLs and reasons. Use at most two per publisher. Do not replace a low-scoring sheet.

Include fixed, visible, two-number comparisons with nonnegative numbers of up to nine whole digits and three decimal places, including ties. Record every comparison from each eligible source in the original order, retaining zeros and repeats. Exclude account-only, randomized, answer-only or ambiguous tasks, ordering lists and mixed units. Exclude an entire sheet if any required comparison is unsupported. Do not transcribe instructions, answers, artwork or other worksheet text. Respect source permissions. Keep transcriptions local. Record only URL, access date, item positions and pairs.

## Run

Make one UTF-8 text file per sheet outside the repository. Use one pair per line, for example `0.28 vs 0.3` or `0.70, 0.7`. Check each transcription twice. Compare valid row count against the sheet. A bad line gets a line number and no score. Resolve all flagged rows before reporting. Keep an exclusion log.

```powershell
node tools/audit.js tests/invented.txt
$worksheets = Get-ChildItem -LiteralPath 'D:\Private\worksheets' -Filter '*.txt' -File
node tools/audit.js $worksheets.FullName
```

The first command tests an invented fixture only. Change the second folder to your own. The browser's Quiz audit accepts the same syntax and shows item-level votes. Pip always uses place value. All rules compare whole parts first. Zip picks more fractional digits, Mox fewer, both reverting to place value on equal lengths. Nub reads the fractional string as an integer. Identical votes across all four make an item non-discriminating for this rule set. Equivalent takes priority over same-length. Remaining categories refer to printed fractional length.

Primary statistic per sheet is the best shortcut score divided by all valid pairs. Also record each shortcut, Pip, all-agree count, item mix and whether any shortcut ties Pip. Keep ties and poor results visible. Summarize the median and range across sheets, and separately report the pooled item-weighted fraction. Do not include proposed replacements in the original results. Replacements come from a search of 891 candidate pairs ranked by new robot distinctions, diversity of disagreement patterns and total disagreements. Treat them as suggestions, never a validated item bank.

## Source and result templates • no worksheets collected

|ID|URL|Date and query rank|Publisher|Included or reason excluded|Verified pair count|
|---|---|---|---|---|---|
| | | | | | |

|ID|N|Longer wins|Shorter wins|Same length|Equivalent|All agree|Zip|Mox|Nub|Pip|Best shortcut / N|
|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | |

Sheets ____ · pairs ____ · shortcut ties with Pip ____ · median and range ____ · pooled all-agree fraction ____ · surprising failures ____.

Search ranking, curriculum differences, duplicated items, publishers and the small convenience sample limit generalization. The robots are explicit simplifications. A real learner may change rules from one item to another.
