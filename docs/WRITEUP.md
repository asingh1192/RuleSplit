# RuleSplit

## The problem and why it matters

Which number is greater, 0.4 or 0.62? Zip counts digits. Pip compares place values. [Both choose 0.62](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/). Give them one mark each and the difference between those rules disappears.

Grades 5–6 are the core audience. These shortcuts are documented into secondary school, so older learners revisiting place value are in scope too. Teachers can test whether their questions reveal the difference.

[Steinle and Stacey, Tables 3–4 and Figure 1](https://www2.merga.net.au/documents/RP_Steinle_Stacey_1998.pdf#page=5) report a 1997 Melbourne sample of 2,517 students in Grades 5–10. The researchers classified 329 students in a group tending to choose the longer decimal and another 329 in a group tending to choose the shorter one. Each group represented 13.1% of that historical sample. Those figures do not estimate prevalence in a classroom today.

[Longitudinal research](https://www2.merga.net.au/documents/RP_Stacey_Steinle_1999.pdf) found that some patterns persisted over a year. Even a familiar comparison such as [1.45 versus 1.5](https://pmc.ncbi.nlm.nih.gov/articles/PMC5695764/) can tempt someone to treat the digits after the point as whole numbers.

## The idea and what already exists

I want learners to become the people who design the test. [Change the 6 to a 3](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/). Zip still prefers the longer number, 0.32. Pip chooses 0.4. Now the learner has a reason to show what four tenths means.

There is substantial prior art. The [Decimal Comparison Test research](https://www2.merga.net.au/documents/RP_Steinle_Stacey_1998.pdf) uses contrasting pairs to reveal patterns. Melbourne’s [Hidden Numbers](https://extranet.education.unimelb.edu.au/SME/TNMY/Decimals/Decimals/teaching/software/hiddnum.htm) already challenges digit-count shortcuts. [NanoRoboMath](https://link.springer.com/article/10.1007/s10649-021-10120-6) uses a robot game for rational numbers. [Swan’s work on conflicting examples](https://www.cs.cmu.edu/~bmclaren/projects/DecimalPoint/literature.html) and [Betty’s Brain](https://aaalab.stanford.edu/papers/Protege_Effect_Teachable_Agents.pdf) precede this project.

Teachers already use [diagnostic question design](https://tipsforteachers.co.uk/diagnostic-questions/). [Eedi](https://arxiv.org/pdf/2512.23633#page=16) associates distractors with misconceptions. [SAQUET](https://arxiv.org/pdf/2405.20529) checks multiple-choice item quality. RuleSplit’s [specific contribution](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/lab.js) is to connect the learner’s own counterexample, robot repair and answer-plus-reason check with a teacher tool that runs the same wrong rules against an entire quiz. I make no claim of being first.

## What I built

[Try the prototype](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/). Predict agreement, then watch the robots run. Rename 0.4 as 0.40, count the shaded hundredths, put both amounts on a common number line and decide whether 40 or 32 pieces cover more. Break Mox’s opposite shortcut, then give Zip a new rule and see where it still fails.

In **Transfer**, each answer comes before a shuffled reason choice. In **Try a sample**, the [invented score example](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/lab.js) gives eight correct answers, five supported by valid reasons. For the other three, the chosen shortcut really does succeed on that particular item. Each gets a pair that breaks it.

In **Quiz audit**, paste comparisons to see where all four rules agree. The [engine](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/engine.js) proposes replacements that separate rules. **Detective** reverses the task. The learner chooses comparisons to identify a hidden rule.

The [JavaScript engine](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/engine.js) preserves printed zeros and compares integer thousandths. [HTML, CSS and SVG](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/) run locally. OpenAI Codex assisted research, design, implementation, testing and drafting. The activity uses no runtime AI. Its [session log](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/lab.js) stays in memory until copied or cleared.

## Evaluation, limits and next steps

[Engineering checks](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/audit.html) passed across 1,232,100 ordered pairs, six rules and two browser widths. The [pilot protocol](EVALUATION.md) is ready. I have collected no learner data, so I make no claim of learning gains.

**Worksheet study** — [Method prepared](AUDIT.md). No public worksheets have been evaluated.

The [pilot plan](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/audit.html) uses three short forms with 3–6 consenting learners. I will compare each person’s answers before, immediately after and one day later, then ask them to make an example without the bots. Separately, I plan to audit 10–15 public worksheets and include every eligible result, even when shortcuts score poorly.

The hardest design problem is distinguishing an inference from a label. Recognizing a reason is easier than producing it. A learner might guess or switch strategies. [Simulated slips](https://rulesplit-decimal-lab.humanebead1024.chatgpt.site/audit.html) also show why Quick Check is only a screening aid. I would use disagreements to begin a conversation, review the wording with a teacher, and test retention with unfamiliar examples in a larger classroom pilot.
