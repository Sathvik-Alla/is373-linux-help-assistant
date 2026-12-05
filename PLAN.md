# Review 1 – Plan – Linux Help Assistant

**Team:** Jakai Fenner and Sathvik Alla  
**Status:** Revised after peer review, December 5, 2026  
**Shared project repository:** [is373-linux-help-assistant](https://github.com/Sathvik-Alla/is373-linux-help-assistant)  
**Demo:** Planned for Build. The walkthrough below is the Plan-stage sketch.

## Reader and task

A student using Ubuntu in an introductory Linux lab needs to tell whether a mounted file system is running out of space. The student asks in everyday language, receives a read-only command and a short explanation, and opens the original documentation to verify it. This is an educational content project.

Start with disk-space lookup using `df` and a comparison with `du`. Jakai's proposal identified about 20 commands as a broader goal. Jakai’s December 4 revised proposal keeps the first release focused on disk-space lookup. The app displays commands for the reader to consider, disables command execution, and requires no accounts or file uploads.

## Sources and permission

| ID | Original source | Version and evidence | Planned use |
| --- | --- | --- | --- |
| GNU-DF | [GNU Coreutils manual, df](https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html) | The indexed GNU page identifies Coreutils 9.11. Checked December 3, 2026. It documents filesystem space and the human-readable option. | Index a short team-authored explanation after both teammates approve its use. Keep the GNU link and version with the note. |
| GNU-DU | [GNU Coreutils manual, du](https://www.gnu.org/software/coreutils/manual/html_node/du-invocation.html) | Jakai’s December 4 proposal identifies the linked HTML as Coreutils 9.12. On December 5, Codex checked the behavior of `-s` and `-h` against the [GNU manual PDF](https://gnu.org/software/coreutils/manual/coreutils.pdf#page=163). | Write a separate team-authored note after source verification and teammate approval. |

The first corpus will use the team's own explanations and link directly to the GNU manual. Copying GNU manual passages into the corpus would require checking and documenting the applicable terms first. Linux manual pages and Ubuntu documentation from Jakai's proposal remain candidates for later expansion.

## Retrieval decision

| Approach | Fit for this task | Limitation |
| --- | --- | --- |
| Vector search | Embeddings can match a question such as “How much room is left?” to a disk-space note even when the reader never types `df`. | Similar wording can put the folder-usage note ahead of the filesystem note. A reviewer must check the retrieved source and the answer. |
| Graph search | Explicit relationships can connect a goal, a command, a flag, and a type of output. That can help when a reader needs to navigate related concepts. | The initial lookup needs one source for a direct answer. A graph would require the team to define and review relationships before testing the same lookup. |

Prototype with vector search in ChromaDB and a Python/FastAPI question page. Docker and the generation model are proposed Build choices. Confirm model access and privacy settings before using live questions. For the tiny corpus, compare top-ranked results for the same questions against a simple keyword baseline. Sathvik's [individual retrieval research](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#rag-actual-checks) recorded a vocabulary mismatch in a separate corpus. It motivates the paraphrase test here.

## Source walkthrough and shared work

1. Jakai drafts note `GNU-DF:v1` from the GNU source and records its URL, version, and checked claim. Sathvik compares the note with the manual before approving it in the shared repository.
2. The index stores the approved note, its source metadata, and its embedding. The proposed test question is “How much space is left on the drive that contains my Downloads folder?”
3. The app retrieves the note and should display `df -h ~/Downloads`. The path selects the filesystem containing Downloads. Read **Avail** for available space.
4. The reviewer opens the citation and checks the command, flag, and explanation. If the retrieved material lacks evidence, the app should say the guide cannot answer the question.

| Beginner question | Suggested command | What to read |
| --- | --- | --- |
| How much space is left on the drive that contains my Downloads folder? | `df -h ~/Downloads` | Read **Avail** for the filesystem containing Downloads. |
| How much space does my Downloads folder use? | `du -sh ~/Downloads` | Read the single estimated disk-usage total for the folder. |

Both examples assume `~/Downloads` exists. If the folder has another name or location, use its actual path.

The team maintains a shared source manifest, approved notes, and a test sheet in the project repository. One teammate authors or implements each item and the other verifies it before it becomes part of the guide.

## User stories and checks

Jakai Fenner owns question handling and command explanations. Sathvik Alla owns source verification behavior and accessibility. Each reviews the other’s work.

| User story | Success check | Owner | Reviewer |
| --- | --- | --- | --- |
| As a beginner, I want to ask how much space is left in plain English. | The walkthrough question returns `df -h ~/Downloads` and identifies the **Avail** column. | Jakai Fenner | Sathvik Alla |
| As a beginner, I want to understand why a command fits. | The folder-usage question returns `du -sh ~/Downloads`, explains what the total measures, and links to GNU-DU. | Jakai Fenner | Sathvik Alla |
| As a beginner, I want to know when the guide has insufficient evidence. | A question about resetting an Ubuntu password returns a scope message without command advice. | Sathvik Alla | Jakai Fenner |
| As a beginner using a phone or keyboard, I want to read and verify the answer. | I can submit the question and open the citation by keyboard, and the answer fits a phone viewport without sideways scrolling. | Sathvik Alla | Jakai Fenner |

## Actual checks at Plan

- December 3, 2026. Codex compared the `df -h` example with the indexed [GNU Coreutils documentation](https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html), which supports the filesystem-space claim and the human-readable flag. This was a documentation check.
- December 3, 2026. Codex reviewed [Jakai's spec](https://github.com/jakai211/IS373-App-Studio-studio2/blob/main/SPEC.md), [learning record](https://github.com/jakai211/IS373-App-Studio-studio2/blob/main/LEARNING.md), and listed issues. The evidence there concerns App Studio. Sathvik's [individual Plan](https://github.com/Sathvik-Alla/is373-career-research/blob/main/PROJECT_RECORD.md) provides background and links to the separate RAG experiment.

- December 5, 2026. Codex checked both example commands against the GNU documentation. The `df` path selects the containing filesystem, and `du -sh` reports a single disk-usage estimate in readable units. These were documentation checks.

## Planned checks for Build

| Check | How to run it | Pass condition |
| --- | --- | --- |
| Supported answer rate | Use a shared test sheet with ten predefined questions, expected outcomes, retrieved note IDs, citations, and reviewer verdicts. Include paraphrases, a folder-vs-filesystem comparison, and an out-of-scope question. | At least 9 of 10 match the expected behavior. An in-scope answer must name the correct command and cite supporting documentation. An out-of-scope case passes when the app reports insufficient evidence. |
| Keyboard | Traverse the question field, submit button and citation with Tab, Shift+Tab and Enter. | Focus remains visible and all controls work. |
| Phone | Use Chrome DevTools at a 390-pixel viewport and repeat on a phone if available. | The field, answer and citation are readable and usable without horizontal scrolling. |
| Privacy | Submit a synthetic secret marker and inspect app logs, request handling, and the outbound model payload. Inspect frontend assets and responses for credentials. | Raw queries stay out of app logs, secrets stay server-side, and only the intended question and public source notes reach the model. Keep testing on synthetic inputs until external data handling is verified. |

## Peer review

**Reviewer and date:** Jakai Fenner, December 4, 2026. [Peer walkthrough feedback, issue #1](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues/1)

**Assumption questioned:** A beginner may have trouble deciding which filesystem row to read when `df -h` lists several mounts.

**Revision applied December 5:** The walkthrough uses Jakai’s path-specific `df -h ~/Downloads` example and places it beside `du -sh ~/Downloads`. The second prompt asks how much space Downloads uses, matching the total that `du -sh` reports. The examples and success checks now reflect this distinction. Jakai proposed the wording in his review. The issue remains open for teammate confirmation of the exact revision.

## Progress

- **Changed.** Applied Jakai’s peer feedback in the shared walkthrough and its success checks.
- **Checked.** Compared both example commands with GNU documentation and linked Jakai’s actual review.
- **Next.** Confirm the exact revision in issue #1. Implement, test, and host the workflow during Build.

Jakai supplied the proposal and Sathvik supplied it, the assignment criteria, and the individual research links for this review. Codex helped draft the revision and checked the linked records. Jakai reviewed the walkthrough and raised the assumption recorded above.
