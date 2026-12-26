# A ten-minute classroom guide to RuleSplit

**Goal** — Help learners explain why 0.4 is greater than 0.32 even though 0.32 has more digits. Grades 5–6 are the core audience. [Research documents these shortcuts into secondary school](https://www2.merga.net.au/documents/RP_Steinle_Stacey_1998.pdf#page=5), so older learners revisiting place value are in scope too.

Open [RuleSplit](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/) on a shared screen. For an offline lesson, open `site/dist/index.html`. No accounts or learner codes are needed.

## Minutes 0–2 · See what the quiz misses

Choose **Quiz audit → Load invented quiz**. Compare Zip’s score with Pip’s. Both get 5/5, but Zip counts decimal places and Pip compares place values. Three highlighted rows say **All agree**. Even the other two robots got those right.

Ask “If I only saw the scores, how could I tell whether Zip understood?” An all-agree row may be useful practice. It cannot distinguish these four rules.

## Minutes 2–4 · Change one question

Paste your own pairs, one per line, preserving zeros. Leave out names. You can practise with these invented pairs.

```text
0.4 vs 0.62
0.4, 0.32
0.4 vs 0.40
```

Select **Audit quiz**. Read across each row. Mox prefers fewer places, while Nub reads the digits after the decimal point as one whole number. Notice where each prediction differs from Pip’s.

In **Replacement candidates**, find a pair where Zip and Pip disagree. Replace one line in the input with that pair, rerun the audit and compare their totals. Choose a replacement that uses units your class has studied.

## Minutes 4–7 · Predict, then prove

1. Open **Lesson**. Ask why both robots picked 0.62 over 0.4. Invite a learner to change the yellow digit so the rules will disagree. If needed, try 3.
2. Before revealing the answer, have everyone predict agreement or disagreement and say why. Press the matching prediction button.
3. Choose **Build the proof**. Have a learner rename 0.4 as 0.40. Count 40 and 32 shaded hundredths, then put the markers at 40 and 32. Ask “Which is farther right? What does each small piece represent?”
4. Choose 0.4. Ask how adding a zero changed the writing while leaving the amount unchanged.

## Minutes 7–10 · Read the two scores

Open **Transfer** from the navigation. Try one pair. Have the class explain the answer aloud before reading the offered reasons. For a quick debrief, open **Try a sample → Sample score reveal**. This switches to invented responses, separate from the class’s answers.

- **Quiz score** counts correct comparisons. The sample gets 8/8.
- **Understanding score** counts correct comparisons paired with a valid selected reason. The sample gets 5/8. Three shortcuts happened to work.

Treat labels as conversation prompts, not diagnoses. For **lucky**, ask “Can you find a pair where that rule fails?” For **mismatch**, ask “Which number would your chosen rule pick?” Even **understood** means a learner recognized a suitable reason. Ask for a fresh example without choices.

**Exit prompt** — “Invent a pair where the shorter decimal wins. Prove it in hundredths.” Allow more time for the full eight-pair Transfer activity.

[Supervised pilot and consent protocol](EVALUATION.md) · [Worksheet audit method](AUDIT.md)
