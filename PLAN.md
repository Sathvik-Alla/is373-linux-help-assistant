# Review 1 – Plan – Linux Help Assistant

**Team:** Jakai Fenner (Member 1) and Sathvik Alla (Member 2)  
**Status:** Draft for team review, December 3, 2026  
**Shared project repository:** [is373-linux-help-assistant](https://github.com/Sathvik-Alla/is373-linux-help-assistant)  
**Demo:** Planned for Build. The walkthrough below is the Plan-stage sketch.

## Reader and task

A student using Ubuntu in an introductory Linux lab needs to tell whether a mounted file system is running out of space. The student asks in everyday language, receives a read-only command and a short explanation, and opens the original documentation to verify it. This is an educational content project.

Start with disk-space lookup using `df` and a comparison with `du`. Jakai's proposal identified about 20 commands as a broader goal. The smaller first release is a proposed scope decision for both teammates to confirm. The app displays commands for the reader to consider, disables command execution, and requires no accounts or file uploads.

## Sources and permission

| ID | Original source | Version and evidence | Planned use |
| --- | --- | --- | --- |
| GNU-DF | [GNU Coreutils manual, df](https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html) | The indexed GNU page identifies Coreutils 9.11. Checked December 3, 2026. It documents filesystem space and the human-readable option. | Index a short team-authored explanation after both teammates approve its use. Keep the GNU link and version with the note. |
| GNU-DU | [GNU Coreutils manual, du](https://www.gnu.org/software/coreutils/manual/html_node/du-invocation.html) | Candidate for the folder-usage comparison. Record the version, access date, and checked claim before use. | Write a separate team-authored note after source verification and teammate approval. |

The first corpus will use the team's own explanations and link directly to the GNU manual. Copying GNU manual passages into the corpus would require checking and documenting the applicable terms first. Linux manual pages and Ubuntu documentation from Jakai's proposal remain candidates for later expansion.

## Retrieval decision

| Approach | Fit for this task | Limitation |
| --- | --- | --- |
| Vector search | Embeddings can match a question such as “How much room is left?” to a disk-space note even when the reader never types `df`. | Similar wording can put the folder-usage note ahead of the filesystem note. A reviewer must check the retrieved source and the answer. |
| Graph search | Explicit relationships can connect a goal, a command, a flag, and a type of output. That can help when a reader needs to navigate related concepts. | The initial lookup needs one source for a direct answer. A graph would require the team to define and review relationships before testing the same lookup. |

Prototype with vector search in ChromaDB and a Python/FastAPI question page. Docker and the generation model are proposed Build choices. Confirm model access and privacy settings before using live questions. For the tiny corpus, compare top-ranked results for the same questions against a simple keyword baseline. Sathvik's [individual retrieval research](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#rag-actual-checks) recorded a vocabulary mismatch in a separate corpus. It motivates the paraphrase test here.

## Source walkthrough and shared work

1. Jakai drafts note `GNU-DF:v1` from the GNU source and records its URL, version, and checked claim. Sathvik compares the note with the manual before approving it in the shared repository.
2. The index stores the approved note, its source metadata, and its embedding. The proposed test question is “How much space is left on my Linux drive?”
3. The app retrieves the note and should display `df -h` with an explanation that it reports space on mounted filesystems in readable units. The reader checks the **Avail** column for the relevant mount and can open the GNU source.
4. The reviewer opens the citation and checks the command, flag, and explanation. If the retrieved material lacks evidence, the app should say the guide cannot answer the question.

The team maintains a shared source manifest, approved notes, and a test sheet in the project repository. One teammate authors or implements each item and the other verifies it before it becomes part of the guide.

## User stories and checks

Jakai Fenner owns question handling and command explanations. Sathvik Alla owns source verification behavior and accessibility. Each reviews the other’s work.

| User story | Success check | Owner | Reviewer |
| --- | --- | --- | --- |
| As a beginner, I want to ask how much space is left in plain English. | The walkthrough question returns `df -h` and identifies the **Avail** column. | Jakai Fenner | Sathvik Alla |
| As a beginner, I want to understand why a command fits. | The answer distinguishes mounted-filesystem space from a folder's usage and opens the supporting source. | Jakai Fenner | Sathvik Alla |
| As a beginner, I want to know when the guide has insufficient evidence. | A question about resetting an Ubuntu password returns a scope message without command advice. | Sathvik Alla | Jakai Fenner |
| As a beginner using a phone or keyboard, I want to read and verify the answer. | I can submit the question and open the citation by keyboard, and the answer fits a phone viewport without sideways scrolling. | Sathvik Alla | Jakai Fenner |

## Actual checks at Plan

- December 3, 2026. Codex compared the `df -h` example with the indexed [GNU Coreutils documentation](https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html), which supports the filesystem-space claim and the human-readable flag. This was a documentation check.
- December 3, 2026. Codex reviewed [Jakai's spec](https://github.com/jakai211/IS373-App-Studio-studio2/blob/main/SPEC.md), [learning record](https://github.com/jakai211/IS373-App-Studio-studio2/blob/main/LEARNING.md), and listed issues. The evidence there concerns App Studio. Sathvik's [individual Plan](https://github.com/Sathvik-Alla/is373-career-research/blob/main/PROJECT_RECORD.md) provides background and links to the separate RAG experiment.

## Planned checks for Build

| Check | How to run it | Pass condition |
| --- | --- | --- |
| Supported answer rate | Use a shared test sheet with ten predefined questions, expected outcomes, retrieved note IDs, citations, and reviewer verdicts. Include paraphrases, a folder-vs-filesystem comparison, and an out-of-scope question. | At least 9 of 10 match the expected behavior. An in-scope answer must name the correct command and cite supporting documentation. An out-of-scope case passes when the app reports insufficient evidence. |
| Keyboard | Traverse the question field, submit button and citation with Tab, Shift+Tab and Enter. | Focus remains visible and all controls work. |
| Phone | Use Chrome DevTools at a 390-pixel viewport and repeat on a phone if available. | The field, answer and citation are readable and usable without horizontal scrolling. |
| Privacy | Submit a synthetic secret marker and inspect app logs, request handling, and the outbound model payload. Inspect frontend assets and responses for credentials. | Raw queries stay out of app logs, secrets stay server-side, and only the intended question and public source notes reach the model. Keep testing on synthetic inputs until external data handling is verified. |

## Peer review

**Status:** Human review, issue link, and team decision pending.

**Question to send to a classmate:** “Follow the disk-space walkthrough. If a beginner asks ‘What is taking up space in my Downloads folder?’, would the proposed guide make it clear whether to use `df` or `du`? Which assumption or wording should we change, and why?”

Record the actual peer's feedback and date in the shared issue, link it here, and add the team's decision and any revision to this Plan.

## Progress

- **Changed.** Turned Jakai's Linux assistant proposal into a draft centered on finding available space and verifying the source. Added a shared review workflow and proposed owners.
- **Checked.** Compared the sample command with GNU documentation and reviewed the GitHub records for prior group evidence.
- **Next.** Confirm scope and ownership with Jakai, verify the second source, publish this Plan in the agreed shared record, and capture the human peer review and decision in an issue. Implement and host the tested workflow at Build.

Jakai supplied the proposal and Sathvik supplied it, the assignment criteria, and the individual research links for this review. Codex helped draft the revision and checked the linked records. Teammate review of the draft is pending.
