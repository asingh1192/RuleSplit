## Inspiration

[ConstructEd 2026](https://constructed-2026.devpost.com/) asks what happens when grades hold steady while understanding slips. [Try one question](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/) with two robots. Which is greater, **0.4 or 0.62**? Both get full marks. Pip compares place values. Zip counts decimal places.

I built RuleSplit to make that gap visible and give learners a way to repair the faulty rule. The diagnostic question is **“Can you change one digit to make the robots disagree?”** I chose decimals because the shortcuts are precise enough to program and test. That let me follow one misconception all the way from a correct answer to a counterexample, a proof and a revised rule.

Grades 5–6 are the core audience. Older learners revisiting place value are in scope too. These shortcuts are documented into secondary school. In [Steinle and Stacey’s 1997 Melbourne study](https://www2.merga.net.au/documents/RP_Steinle_Stacey_1998.pdf#page=5), 329 of 2,517 students in Grades 5–10 tended to choose the longer decimal and another 329 the shorter. Each group was 13.1% of that historical sample. [Follow-up research](https://www2.merga.net.au/documents/RP_Stacey_Steinle_1999.pdf) found some patterns persisted over a year. A comparison like [1.45 versus 1.5](https://pmc.ncbi.nlm.nih.gov/articles/PMC5695764/) illustrates a related trap. Reading 45 and 5 as whole numbers gives the wrong answer.

## What it does

Change 0.62 to **0.32**. Predict whether the robots will agree. Zip still picks the longer decimal. Pip now picks 0.4. The learner proves why by renaming four tenths as forty hundredths, counting shaded squares and placing both amounts on a number line. Then they challenge Mox’s opposite shortcut and repair Zip by testing a new rule on eight pairs.

The method also tests the assessment itself. In **Quiz audit**, teachers paste decimal pairs from a worksheet and see which questions a shortcut can answer correctly. RuleSplit suggests replacements that separate the rules. **Detective** reverses the challenge. A learner designs questions to identify a hidden robot.

The [Decimal Comparison Test](https://www2.merga.net.au/documents/RP_Steinle_Stacey_1998.pdf), [Hidden Numbers](https://extranet.education.unimelb.edu.au/SME/TNMY/Decimals/Decimals/teaching/software/hiddnum.htm) and [NanoRoboMath](https://link.springer.com/article/10.1007/s10649-021-10120-6) informed the design, alongside [conflicting examples](https://www.cs.cmu.edu/~bmclaren/projects/DecimalPoint/literature.html), [teaching an agent](https://aaalab.stanford.edu/papers/Protege_Effect_Teachable_Agents.pdf), [diagnostic questions](https://tipsforteachers.co.uk/diagnostic-questions/), [Eedi](https://arxiv.org/pdf/2512.23633#page=16) and [SAQUET](https://arxiv.org/pdf/2405.20529). My contribution is to connect a learner’s own counterexample, robot repair and reasoning check with a teacher audit using those same rules. I make no claim of being first.

## How I built it

I used HTML, CSS, SVG and JavaScript. The [rule engine](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/engine.js) preserves trailing zeros so the robots can see that 0.4 and 0.40 look different. It compares integer thousandths to establish that they have the same value.

The [activity](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/lab.js) runs locally and keeps responses in memory unless a facilitator copies them. OpenAI Codex assisted with research, design, implementation, testing and writing. The robots follow explicit rules without runtime AI.

## Challenges

A learner can find a split by clicking around. That is why the lesson asks for a prediction first, then a proof. A second challenge is that choosing a reason from a list tests recognition. A learner might guess, change strategies or explain the answer differently aloud. I use the labels to prompt a conversation.

## What I learned

In **Try a sample → Sample score reveal**, the invented responses earn **8/8 on the quiz and 5/8 for understanding**. Three chosen shortcuts happened to work. For each one, the app shows a pair where it fails. The gap matters for teachers too. If every rule gives the same answer, that question cannot tell the rules apart.

[Engineering checks](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/audit.html) passed across 1,232,100 ordered pairs, six rules and two browser widths. The evaluation is ready, but I have collected no learner data and make no claim of learning gains.

## What's next

- **Classroom pilot.** Start with [3–6 consenting learners](https://github.com/asingh1192/RuleSplit/blob/main/docs/EVALUATION.md). Compare each learner’s answers before, immediately after and a day later. Ask for a new example without hints. Review the wording with a teacher before a larger classroom pilot.
- **Worksheet audit.** No public worksheets have been evaluated yet. I plan to [audit 10–15 worksheets](https://github.com/asingh1192/RuleSplit/blob/main/docs/AUDIT.md) and publish every eligible result, including quizzes where the shortcuts fail.
- **Beyond this release.** After evaluating the decimal lesson, I would explore whether the same rule engine could test fraction misconceptions. The current prototype covers decimals only.
