# Linux Help Assistant

## Proposed chat upgrade

Run `python -m http.server 8381 --bind 127.0.0.1` in the repository and open http://127.0.0.1:8381/. Run `node check.mjs` and `node check-chat.mjs` for the original and expanded checks.

The browser checks exclusions and direct matches first. For other questions, Transformers.js 3.7.2 loads Xenova/all-MiniLM-L6-v2 (q8 WASM) and embeds 36 example questions and the query locally. The best cosine similarity must reach 0.53 and beat the next card by 0.04. These initial thresholds need more independent evaluation. Search returns authored answers with fixed read-only commands. No model generates or runs commands. Direct matches still work with AI off or a failed model download.

Try “What is the name of the person logged in?” with AI on and off. Compare the result with `man whoami`. Also try “Compare df and du”, “delete files” and an unrelated question. The first semantic search requires network access for third-party runtime and model files. Browser memory holds chat and vectors until refresh. Clear chat removes the visible conversation and follow-up context.

The new examples in library.mjs are original summaries with links to individual GNU Coreutils manual entries. Reviewers should verify the flags and links on Ubuntu before publication. Automated source checks encountered rate limits. Codex assisted implementation and browser checks. This branch does not represent new teammate approval or a change to the original submission.

## Earlier two-command release


Linux Help Assistant is an IS373 group project for students learning Ubuntu in an introductory Linux lab. The proposed tool answers plain-language questions with a Linux command, a short explanation, and a link to the original documentation.

**Current stage:** [Final demo](FINAL-DEMO.md). See [Review 4 Improve](#improve) for peer feedback and [Checked release](#checked-release) for setup, checks and limitations.

## Improve

[Review 4 repository branch](https://github.com/Sathvik-Alla/is373-linux-help-assistant/tree/codex/review4-improve) · [Live demo](https://sathvik-alla.github.io/is373-linux-help-assistant/) · [Setup and test results](CHECKED-RELEASE.md) · [GNU sources and permissions](PLAN.md#sources-and-permission)

### Earlier `df` walkthrough and teammate follow-up

[Jakai’s walkthrough evidence](FINAL-DEMO.md#jakais-downloads-walkthrough-evidence) links his contribution, the version he tested, and the expected and observed results.

- **December 4 feedback.** Jakai Fenner asked which row a beginner would read when `df -h` lists multiple filesystems. He proposed using the Downloads path and showing the folder-usage command alongside it. [Issue #1](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues/1)
- **December 5 change.** The revised walkthrough uses `df -h ~/Downloads` to select the filesystem containing Downloads and directs readers to **Avail** for remaining space. The companion `du -sh ~/Downloads` example shows how much space the folder itself uses. [Plan revision](PLAN.md#peer-review) · [Implemented guide text](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/a74515d14625e71d074f41d232446394d1db3e5c/retrieval.mjs#L1-L16)
- **December 8 teammate follow-up.** Jakai reported that asking how much space was left on the drive containing Downloads returned `df -h ~/Downloads` and the expected **Avail** explanation. He opened the GNU citation and confirmed that it explains how the supplied path selects its containing filesystem. Sathvik also recorded a separate hosted check. [Jakai’s reported follow-up](CHECKED-RELEASE.md#completed-teammate-review--december-8-2026) · [Sathvik’s hosted checks](#sathviks-hosted-retest)

### Review 4 classmate observation and retry pending

**Task for the uncoached attempt:** “Use the guide to find which value tells you how much space is left on the drive containing Downloads, then show where the source supports your answer.”

**Missing evidence:** An observed, uncoached first attempt by a classmate, including what they tried and where they got stuck, and a retry of the same task by that classmate after a change addressing the observed difficulty. Issue #1 records a reviewer’s anticipated sticking point. Jakai’s later report documents the hosted result he saw as a teammate. The Review 4 observation, any resulting change, and the same classmate’s retry outcome are pending.

### Pre-submission verification — December 9, 2026

- **Repository.** GitHub confirmed that all nine commits from the Review 2 Build, Review 3 Checked release, and Review 4 Improve branches reached `main`. GitHub also confirmed a branch protection rule requiring pull requests on `main`. [Merged integration PR #7](https://github.com/Sathvik-Alla/is373-linux-help-assistant/pull/7)
- **Live demo.** Codex checked four prompts. Available space returned `df -h ~/Downloads` and identified **Avail**. Folder usage returned `du -sh ~/Downloads`. The comparison returned both commands and sources. “How can I free space on my Linux drive?” returned no matching source. Both GNU manuals opened and supported the command explanations. [Live demo](https://sathvik-alla.github.io/is373-linux-help-assistant/) · [GNU df manual](https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html) · [GNU du manual](https://www.gnu.org/software/coreutils/manual/html_node/du-invocation.html)
- **Automated checks.** Codex reran `node check.mjs`. Phrase matching passed 10/10 cases and the measurement/reclaiming regressions passed 4/4. [Check script](check.mjs) · [Recorded baseline output](check-results.txt)

### Demo and contributions

The class demo must finish by December 10 at 2:20 p.m. Eastern. Presentation completion is pending confirmation. Each teammate submits this Improve link and a personal contribution line in their own Canvas box by December 11 at 11:59 p.m. Eastern.

- **Jakai Fenner** identified the multi-filesystem ambiguity and checked the revised answer and GNU citation on the hosted guide.
- **Sathvik Alla** checked the hosted filesystem-space, folder-usage, comparison, and out-of-scope responses.
- **Codex** prepared the Review 4 branch and assembled this evidence record from the existing project history.

## Checked release

**December 8, 2026 · Linux Help Assistant · Jakai Fenner and Sathvik Alla.**

[Hosted demo](https://sathvik-alla.github.io/is373-linux-help-assistant/) · [Pinned application source](https://github.com/Sathvik-Alla/is373-linux-help-assistant/tree/a74515d14625e71d074f41d232446394d1db3e5c) · [Setup, storage, permissions, source trace and check results](CHECKED-RELEASE.md) · [Machine-readable hosted verification](evidence/checked-release.json) · [Original peer feedback, Issue #1](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues/1)

The hosted release is the two-command static guide. Its three runtime files match commit `a74515d14625e71d074f41d232446394d1db3e5c` after normalizing Windows line endings. The separate FastAPI/Chroma prototype is linked as local import/persistence evidence, not as the hosted application. This record preserves the distinction between team contributions, assistant checks and unfinished human presentation/retest work.

## First use case

| Beginner question | Suggested command | What to read |
| --- | --- | --- |
| How much space is left on the drive that contains my Downloads folder? | `df -h ~/Downloads` | The **Avail** column shows available space on the filesystem containing Downloads. |
| How much space does my Downloads folder use? | `du -sh ~/Downloads` | The single total estimates the folder's disk usage. |

Both examples assume `~/Downloads` exists. If your folder has another name or location, use its actual path. [GNU documentation for df](https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html) · [GNU documentation for du](https://www.gnu.org/software/coreutils/manual/html_node/du-invocation.html)

## Peer review

On December 4, Jakai Fenner asked how a beginner would know which row to read when `df -h` lists several filesystems. The revised Plan uses the Downloads path to select the relevant filesystem and puts both examples side by side. [Jakai’s feedback in issue #1](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues/1) · [Revision in the shared Plan](PLAN.md#peer-review)

## How it will work

1. The team writes and reviews short explanations based on original documentation, recording the source URL and version for each note.
2. Vector search retrieves relevant notes for a student's question, even when the question uses different words from the documentation.
3. The assistant uses those notes to explain the command and cite its source. If the notes lack enough evidence, it says so.

The proposed stack is Python, FastAPI, and ChromaDB. The tool displays commands for students to review. It has no command execution, accounts, or file uploads in scope.

## Planned checks

The team will test ten questions and aim for at least nine correct outcomes, including citation accuracy and an appropriate response to an out-of-scope question. The Plan also describes keyboard navigation, phone layout, and privacy checks.

## Contributors

- [Jakai Fenner (@jakai211)](https://github.com/jakai211) drafted the initial proposal and owns question handling and command explanations.
- [Sathvik Alla (@Sathvik-Alla)](https://github.com/Sathvik-Alla) brought retrieval research into the Plan and owns source verification and accessibility.

Each teammate reviews the other's work.

## Build

This is the shared Canvas submission record. The public demo runs on GitHub Pages. Jakai's FastAPI prototype and its local Docker retest provide evidence for the retrieval alternative.

[Public demo](https://sathvik-alla.github.io/is373-linux-help-assistant/) · [Hosted implementation PR #3](https://github.com/Sathvik-Alla/is373-linux-help-assistant/pull/3) · [Jakai's vector experiment](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/review2/rag-build/BUILD.md#local-checks) · [FastAPI retest in PR #4](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/codex/rag-hosting/BUILD.md#local-docker-retest-for-pr-4)

The first Build covers two Ubuntu disk-space questions. The browser matches question wording to one or both notes and displays the command, the part of the output to read, and the original manual. Questions outside the supported scope can return an empty result. The app runs entirely in the browser and displays commands for the reader to review.

### Demo and permitted sources

Open the [hosted Linux Help Assistant](https://sathvik-alla.github.io/is373-linux-help-assistant/). GitHub Pages publishes the Review 2 branch. [Draft PR #3](https://github.com/Sathvik-Alla/is373-linux-help-assistant/pull/3) · [Pages deployment](https://github.com/Sathvik-Alla/is373-linux-help-assistant/actions/runs/48167248316)

1. Select **Try available space**. The question matches the available-space rule and retrieves GNU-DF:v1. The answer shows `df -h ~/Downloads` and tells the reader to inspect **Avail** for the filesystem containing that path.
2. Open the GNU citation and verify that a path selects its containing filesystem and that `-h` formats sizes in readable units. [GNU Coreutils manual for df](https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html)
3. Select **Try folder usage**. The question retrieves GNU-DU:v1 and displays `du -sh ~/Downloads` with an explanation of the summarized total. The source documents both flags. [GNU Coreutils manual for du](https://www.gnu.org/software/coreutils/manual/html_node/du-invocation.html)

The [two stored notes](retrieval.mjs) adapt our project explanations from the revised Plan and link to the official manuals. Each note stores its own ID, source URL, suggested command, and explanation. The app renders that stored text directly. [Plan source and permission record](PLAN.md#sources-and-permission)

### Alternative and actual check

On December 8, 2026, Codex ran [the ten-case comparison](check.mjs) with `node check.mjs`. [Recorded output](check-results.txt)

| Approach | Exact matches | Observed behavior |
| --- | --- | --- |
| Whole-word keyword counts | 6/10 | Returned a tie for two folder questions, missed “free storage,” and returned a note for a file-deletion request. |
| Phrase matching with scope rules | 10/10 | Selected the expected note IDs for direct questions and paraphrases, returned both for the comparison, and returned no notes for the three out-of-scope cases. |

The browser uses phrase matching because it distinguished the two intents in this corpus and let us display reviewed text directly. This changes the Plan's proposed vector-search prototype. The cases informed the rules, so the result measures these examples only. New phrasing may miss a note or match the wrong one. The browser is a static retrieval prototype with no model inference.

Jakai's individual assistant also compared lexical retrieval approaches and kept query traces. Sathvik's individual RAG Build documented a case where the same retrieved passage produced an unsupported model answer under one wording and a correct answer under another. Those results informed the decision to display fixed explanations for two notes. [Jakai's RAG Build](https://github.com/jakai211/is373-devops-knowledge-assistant/tree/review2/build) · [Sathvik's RAG Build](https://github.com/Sathvik-Alla/is373-rag-research/tree/codex/review-2-build)

Jakai's group prototype tested raw MiniLM vector retrieval and keyword overlap on seven single-source questions. Both scored 6/7, with different misses. Raw vector retrieval ranked folder usage first for the available-space question. Keyword overlap ranked filesystem space first for the folder-usage question. Intent reranking corrected the ambiguity in his local prototype. We chose the static phrase-matching approach for the two-command hosted demo so the reader can follow a direct path from a question to a cited explanation. The hosted and vector evaluations use separate question sets. [Vector comparison and traces](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/review2/rag-build/BUILD.md#local-checks) · [FastAPI Docker retest](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/codex/rag-hosting/BUILD.md#local-docker-retest-for-pr-4)

A hosted review identified a scope error. “How can I free space on my Linux drive?” returned a measurement command even though the question asked how to reclaim space. The hosted branch now filters reclaiming requests before retrieval, including requests to compress a folder. The four added automated checks verify two reclaiming requests and two measurement requests. [Recorded regression output](check-results.txt)

### Hosted walkthrough result

On December 8, 2026, Codex entered “How much space is left on the drive that contains my Downloads folder?” on the public site and clicked **Find command**. It returned one note, GNU-DF:v1, showed `df -h ~/Downloads`, and identified **Avail** for the filesystem containing Downloads. Clicking the citation opened the GNU Coreutils 9.12 manual, which confirmed that a path selects the containing filesystem and that `-h` prints human-readable sizes. The folder example returned `du -sh ~/Downloads` and cited GNU-DU:v1. [Hosted demo](https://sathvik-alla.github.io/is373-linux-help-assistant/) · [GNU df manual](https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html)

### Hosted regression retest

After GitHub Pages deployed commit `52ed1a0`, Codex submitted five questions on the public app. The free-space measurement and available-storage paraphrases returned GNU-DF:v1. The comparison returned both citations. “How can I free space on my Linux drive?” and the Downloads compression request both displayed **no matching source**, with no command or citation. [Pages deployment](https://github.com/Sathvik-Alla/is373-linux-help-assistant/actions/runs/48189297731)

### Sathvik's hosted retest

Sathvik submitted these questions on the hosted app and captured screenshots of the results. The outputs below are his browser observations.

| Question | Observed result |
| --- | --- |
| How much room is left on my Linux drive? | One note, GNU-DF:v1. The app returned `df -h ~/Downloads` and identified **Avail** for the containing filesystem. |
| How big is my Downloads directory? | One note, GNU-DU:v1. The app returned `du -sh ~/Downloads` and explained the single folder-usage total. |
| What is the difference between df and du? | Two notes. The app displayed both commands, their separate explanations, and their respective GNU citations. |
| What command lines is used to locate files? | The app displayed that it had no matching source and offered no command. |

Jakai subsequently reported his completed hosted retest and citation check; see [Completed teammate review](CHECKED-RELEASE.md#completed-teammate-review--december-8-2026). His earlier walkthrough feedback and separate retrieval prototype are linked below.

### Contributions and integration

- Jakai Fenner drafted the Linux assistant proposal and tested the Plan walkthrough. He identified the ambiguity in a multi-filesystem listing and proposed using the Downloads path and comparing it with folder usage. The hosted app uses those examples. Jakai also opened a separate Build draft with local MiniLM retrieval, a keyword comparison, persistent imports, cited notes, and optional generation. [Jakai Build PR #2](https://github.com/Sathvik-Alla/is373-linux-help-assistant/pull/2) [Jakai's review, issue #1](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues/1)
- Sathvik Alla supplied the assignment and the individual research that informed the retrieval comparison and directed publication and hosted verification of the group Build. The shared Plan assigns source verification and accessibility to Sathvik and question handling and command explanations to Jakai. [Shared Plan](PLAN.md#user-stories-and-checks)
- Codex implemented the static prototype, ran the automated comparison, configured GitHub Pages, and checked the hosted walkthrough. Sathvik subsequently ran the hosted checks above. Jakai subsequently reported a hosted retest, documented in the Checked release record.
