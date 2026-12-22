# AB-410 Practice Lab

[Open the practice app](https://harsimran30.github.io/ab-410-practice-lab/) · [Microsoft Learn exam outline](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-410)

An independent study app for **AB-410: Building Intelligent Applications**. Its 90 original questions use business scenarios, case exhibits, single-best-answer decisions, and exact-match multi-select. They are not official Microsoft questions, recalled exam items, or a predictor of a scaled exam score.

| Exam domain | Course objectives | Study bank | Mixed mock |
|---|---|---:|---:|
| Create a foundation for intelligent applications | AI-enabled solution design; Dataverse data models | 30 | 11 |
| Create intelligent applications | Model-driven apps; canvas apps | 30 | 11 |
| Build business application logic and automation | Cloud flows; prompts and models in AI Hub; business and process logic | 30 | 18 |

**Study by category:** Choose a domain or one of seven course objectives. Check a choice for credit or reveal without scoring. The review identifies the deciding constraint, explains every option and when it would apply, and links to Microsoft Learn.

**[Official Microsoft practice](https://harsimran30.github.io/ab-410-practice-lab/official-practice.html):** Open Microsoft's AB-410 Practice Assessment in AI Skills Navigator. Its results are separate from lab scores. Return to the lab's original study questions, explanations, or flashcards to review a missed concept.

**[Flashcards](https://harsimran30.github.io/ab-410-practice-lab/flashcards/):** Browse 72 concepts across all seven objectives. Start with a question you missed: name the clue, look up the concept, then explain what would change your choice in the worked example. Each card links to its Microsoft Learn article. The library has no daily limit and never reads or changes practice progress.

**Review today:** Predict a decision before revealing its rationale, a requirement that would change the decision, and its Microsoft Learn source. There are 21 original concept cards, three per course objective. Use **Add concept to review** beside a study or submitted-mock explanation; for a correct answer, distinguish **I guessed** from **I knew why**. Unseen concepts from study misses or submitted-mock misses are also prioritized. The five-card daily limit follows your browser's local calendar, and unfinished work stays eligible on later days.

Missed or guessed cards return the next day. Confident reviews space out to 3, 7, 14 and then 30 days. After the first explanation, a later visit starts with a different scenario and no answer options. The review record distinguishes explanations seen from the self-rated result of the **first delayed check**; rereading or repeating that scenario does not improve that result. Review never contributes to a study or mock score.

**Discuss a question:** In study or after mock submission, use **Copy tutor prompt**, then paste it into ChatGPT or Claude yourself. The prompt includes the objective, any case exhibit, the full question and options, and Microsoft Learn references. It asks for an independent answer and examples of when the alternatives would fit. Only a reviewed question includes your choice and the app's non-authoritative key. Review and tutor controls are not shown on live mock questions. Nothing is sent automatically. If copying is unavailable or you're offline, the app selects the prompt for manual copying.

**Mixed mock exam:** Practice with 40 questions drawn without replacement from the bank. You can revise answers, flag items, switch away, and resume before submitting. Submission locks the attempt, scores against all 40 questions, and unlocks explanations. Questions skipped or partially answered receive no credit. A new mock replaces the prior mock but does not clear study progress.

**Run locally:** Download the repository, keep its folder structure, and open `index.html` in a modern browser. No installation or server is required. Study, exam and review progress stay in browser local storage when available; they do not sync across devices, origins, or browser profiles. The optional prediction scratchpad is not saved. Microsoft Learn links require internet access.

**Add a library card:** In `flashcards/cards.js`, add one entry under its objective key from `objectives.js`: `title`, `explanation`, `example`, and `source` (the article path after `https://learn.microsoft.com/en-us/`). The filters and page counts update from the data. The separate `review-cards.js` bank and its scheduled-review IDs do not need to change.

The site is static and served by GitHub Pages from the repository root on `main`. No accounts, API keys, analytics, or backend are required by the app.

### Why 16 more library cards?

We compared the decision in each of the 30 standalone and 60 case questions with the explanations **and examples** on the 56 published cards. The organizing headings are the seven objectives in the [English study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-410). At the December 9, 2026 review, Learn displayed the December 18 revision; its change log lists no domain weight change. The distribution below describes this practice bank, not a forecast of exam questions.

| Objective | Questions reviewed | Cards before → after | What warranted a card of its own |
|---|---:|---:|---|
| Solution design | 13 | 7 → 9 | Whether an import removes omitted components; why a local edit can still override a successful import. Dependencies and pipeline promotion already had examples. |
| Data models | 17 | 9 → 13 | Share a row without transferring ownership; link two rows with Append and Append To; control parent deletion; capture column history. None is the same as hiding or securing a field. |
| Model-driven apps | 10 | 7 → 9 | Match a Quick Find search rather than just display a column; restrict a form's list to the current parent's rows. A public view by itself does neither. |
| Canvas apps | 20 | 9 → 12 | Stop dependent writes after a failed Patch; act on the pressed gallery row rather than the selected row; generate and test an agent from an app. |
| Cloud flows | 12 | 9 → 12 | Retry without duplicating an external action; poll a job already started; define reusable actions for an API without a built-in connector. An error handler, a loop counter and a connection reference solve different problems. |
| AI Hub prompts and models | 11 | 8 → 10 | Group training examples by document layout; choose object detection when a photo must yield locations and counts, not text. |
| Business and process logic | 7 | 7 → 7 | No additional mechanism needed. Existing cards already distinguish a draft save from advancing a stage, and a reporting total from a safe decision about the last available funds. |

We added a card when a learner needed a different product behavior to decide a new example. We revised the original card when it already taught that behavior. For instance, field confidence was **not** a missing topic: the extraction card now shows why scores of 0.99 and 0.83 fail a per-field minimum of 0.90 even though their average passes. Likewise, a returning auditor illustrates why one accreditation row is needed **per stay**, not just per auditor and plant. Narrow settings and one-off constraints can stay in their questions. **16 is a recommendation for these gaps, not a number to memorize or a guarantee of passing.**

All 90 questions retain their positions, answer letters and scoring rules. One product correction matters in particular: the handover question now uses a custom Service Request table because [Dynamics 365 Case has a different summary feature](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/configure-form-row-summary). The edits also clarify that reviewers need basic table privileges, User-level Read does not hide rows shared separately, and preventing child writes after a failed parent save does not roll back a parent that was successfully saved. The monitoring case uses the affected user's session; the prompt-format case distinguishes changing a design-time example from using the saved format at run time.
