# Faster Isn't Better

**Engineering Discipline as the Missing Layer in AI-Augmented Development**

*Justin M Russas — Principal Engineer | AI-Augmented Engineering*

---

## Abstract

AI coding tools produce a measurable perception gap: developers report significant speedups while objective measurement shows no improvement — or worse. Industry data from METR, DORA, GitClear, CodeRabbit, and Faros AI converges on the same conclusion: AI accelerates code generation but degrades code quality, delivery stability, and maintainability when deployed without engineering discipline.

This paper synthesizes the 2025 research landscape with practitioner data from six AI-augmented projects spanning game engines, AI orchestration pipelines, RAG systems, and regulated medical device tooling. It presents a 4-principle, 14-convention framework. On the author's own projects, the share of AI-generated code revised within two weeks fell from an estimated 30–40% to an estimated 10–15% after the framework was adopted. That is single-practitioner (n=1) observation, not a controlled measurement.

The core argument: the defects AI introduces are not bugs that better models will fix. They are structural — architectural drift, semantic mismatches, coupling that compounds over months. The solution is not to wait for better models but to apply engineering discipline to the generation process itself.

---

## Key Findings

| Source | Finding |
|--------|---------|
| **METR (2025)** | Experienced developers were 19% slower with AI; before the study they forecast a 24% speedup, and afterward they still believed AI had sped them up by 20% |
| **GitClear (2025)** | Code duplication up 8x, refactoring down 60% |
| **CodeRabbit (2025)** | AI-authored code carries 1.7x more issues, 3x more readability defects |
| **DORA (2025)** | AI adoption negatively correlated with delivery stability without process |
| **Faros AI (2025)** | Individual task completion up 21%. Organizational delivery velocity: unchanged |
| **Practitioner data (n=1)** | Two-week rework on the author's projects fell from an estimated 30–40% to an estimated 10–15% after applying the conventions |

---

## Download

**[Faster-Isnt-Better.pdf](Faster-Isnt-Better.pdf)** (v1.2, December 2026). Earlier versions: [v1.0](Faster-Isnt-Better-v1.0.pdf) (February 2026), [v1.1](Faster-Isnt-Better-v1.1.pdf) (March 2026). The editable source is `Faster-Isnt-Better.md`; `build.js` renders it.

## Revision history

**v1.1 (March 15, 2026):** source and attribution fixes. The 45% debugging time-cost statistic re-sourced to Stack Overflow; Qodo statistics revised to match the source report; IBM Systems Science Institute attribution corrected to Boehm (1981) and NIST; CodeRabbit security-finding range corrected to "up to 2.7x"; GitClear churn wording "revised" corrected to "reverted"; CMU repository count 807 to 806; references renumbered [1]–[13]; full URLs added for ShiftMag and IT Pro; METR tool-generation note added.

**v1.2 (December 29, 2026):** four further corrections. No findings or recommendations changed.

1. **METR perception gap.** v1.0 and v1.1 said developers "still felt faster in subsequent sessions" after being shown their own data. METR did not report that. METR reported that, after the study, developers still believed AI had sped them up by about 20%. The text now says that. Figure 1 is the original image, and its middle bar is still labeled "while working"; read that bar as the post-study estimate.
2. **METR follow-up quote.** The "head's going to explode" remark was attributed to a developer from the original 2025 cohort. METR attributes it to a developer in the new 2026 study. Corrected.
3. **"528 contributions."** Earlier versions reused the orchestration engine's test count (528 tests) as if it were a count of AI-generated contributions. The sentence now refers to the volume of AI-generated code in general, with no count.
4. **"65% reduction."** The abstract and this page summarized an estimated drop from 30–40% to 10–15% as "approximately a 65% reduction." Dividing one estimate by another produced false precision. The ranges are now stated as estimates with no derived percentage.

The v1.0 and v1.1 PDFs are kept beside this one.

---

## Companion Framework

The practical conventions described in this paper are maintained as an open framework:
**[AI Engineering Conventions](https://github.com/JMRussas/ai-engineering-conventions)**

---

## Citation

```
Russas, J.M. (2026). Faster Isn't Better: Engineering Discipline as the Missing
Layer in AI-Augmented Development (v1.2). https://github.com/JMRussas/ai-engineering-research
```

---

## License

This work is licensed under [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/). You may share it freely with attribution. No derivatives.
