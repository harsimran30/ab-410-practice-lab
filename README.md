# AB-410 Practice Lab

[Open the practice app](https://harsimran30.github.io/ab-410-practice-lab/) · [Microsoft Learn exam outline](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-410)

An independent study app for **AB-410: Building Intelligent Applications**. Its 90 original questions use business scenarios, case exhibits, single-best-answer decisions, and exact-match multi-select. They are not official Microsoft questions, recalled exam items, or a predictor of a scaled exam score.

| Exam domain | Course objectives | Study bank | Mixed mock |
|---|---|---:|---:|
| Create a foundation for intelligent applications | AI-enabled solution design; Dataverse data models | 30 | 11 |
| Create intelligent applications | Model-driven apps; canvas apps | 30 | 11 |
| Build business application logic and automation | Cloud flows; prompts and models in AI Hub; business and process logic | 30 | 18 |

**Study by category:** Choose a domain or one of seven course objectives. Check a choice for credit or reveal without scoring. The review identifies the deciding constraint, explains every option and when it would apply, and links to Microsoft Learn.

**[Flashcards](https://harsimran30.github.io/ab-410-practice-lab/flashcards/):** Browse 56 concepts across all seven objectives. Filter by category or search the explanations and business examples. Open **Worked example** on a card for the scenario and its Microsoft Learn article. This library has no daily limit and never reads or changes practice progress.

**Review today:** Predict a decision before revealing its rationale, a requirement that would change the decision, and its Microsoft Learn source. There are 21 original concept cards, three per course objective. Use **Add concept to review** beside a study or submitted-mock explanation; for a correct answer, distinguish **I guessed** from **I knew why**. Unseen concepts from study misses or submitted-mock misses are also prioritized. The five-card daily limit follows your browser's local calendar, and unfinished work stays eligible on later days.

Missed or guessed cards return the next day. Confident reviews space out to 3, 7, 14 and then 30 days. After the first explanation, a later visit starts with a different scenario and no answer options. The review record distinguishes explanations seen from the self-rated result of the **first delayed check**; rereading or repeating that scenario does not improve that result. Review never contributes to a study or mock score.

**Discuss a question:** In study or after mock submission, use **Copy tutor prompt**, then paste it into ChatGPT or Claude yourself. The prompt includes the objective, any case exhibit, the full question and options, and Microsoft Learn references. It asks for an independent answer and examples of when the alternatives would fit. Only a reviewed question includes your choice and the app's non-authoritative key. Review and tutor controls are not shown on live mock questions. Nothing is sent automatically. If copying is unavailable or you're offline, the app selects the prompt for manual copying.

**Mixed mock exam:** Practice with 40 questions drawn without replacement from the bank. You can revise answers, flag items, switch away, and resume before submitting. Submission locks the attempt, scores against all 40 questions, and unlocks explanations. Questions skipped or partially answered receive no credit. A new mock replaces the prior mock but does not clear study progress.

**Run locally:** Download the repository, keep its folder structure, and open `index.html` in a modern browser. No installation or server is required. Study, exam and review progress stay in browser local storage when available; they do not sync across devices, origins, or browser profiles. The optional prediction scratchpad is not saved. Microsoft Learn links require internet access.

**Add a library card:** In `flashcards/cards.js`, add one entry under its objective key from `objectives.js`: `title`, `explanation`, `example`, and `source` (the article path after `https://learn.microsoft.com/en-us/`). The filters and page counts update from the data. The separate `review-cards.js` bank and its scheduled-review IDs do not need to change.

The site is static and served by GitHub Pages from the repository root on `main`. No accounts, API keys, analytics, or backend are required by the app.
