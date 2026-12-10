# Checked release

December 8, 2026 (Eastern). Shared evidence for Group Review 3. Codex prepared this record and performed the new checks at Jakai's request. This is not a claim that the in-class demo occurred.

## Version and agreed scope

- [Repository](https://github.com/Sathvik-Alla/is373-linux-help-assistant), [hosted demo](https://sathvik-alla.github.io/is373-linux-help-assistant/), [pinned runtime source a74515d](https://github.com/Sathvik-Alla/is373-linux-help-assistant/tree/a74515d14625e71d074f41d232446394d1db3e5c).
- The release answers two tasks: available filesystem space (`df`) and folder disk usage (`du`), plus their comparison. It displays fixed, cited notes using phrase rules. It neither executes commands nor generates model answers.
- [Runtime hash results](evidence/checked-release.json) show HTTP 200 and matching LF-normalized SHA-256 values for `index.html`, `app.mjs`, and `retrieval.mjs`. A branch can move; the commit above is the reproducible source. This documentation branch does not change those files or republish the site.
- [Pages deployment](https://github.com/Sathvik-Alla/is373-linux-help-assistant/actions/runs/48189297731) and [static branch workflow](https://github.com/Sathvik-Alla/is373-linux-help-assistant/actions/runs/48189497474) passed. Their success is separate from the fresh hosted hash check.

## Run the same version

Prerequisites: Git, Node.js with ES modules (new checks used Node 25.9.0), Python 3 for a local static HTTP server, and a browser. No API key or package installation is needed for the static guide.

```sh
git clone https://github.com/Sathvik-Alla/is373-linux-help-assistant.git
cd is373-linux-help-assistant
git checkout a74515d14625e71d074f41d232446394d1db3e5c
node check.mjs
python -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/`. On systems where Python is named `python3`, substitute that command. Stop the local server with Ctrl+C. Serve over HTTP rather than opening the HTML as a local file, because the browser loads JavaScript modules.

To rerun the added release audit, stop the server, check out `review3/checked-release`, and run `node check-release.mjs`. It makes read-only HTTPS requests and rewrites the local `evidence/checked-release.json`; failure means the current hosted runtime differs or a check failed. It does not deploy anything. The runtime files on this record branch are unchanged from the pinned application.

## One output traced to its source

Observed in the hosted browser December 8:

1. Enter “How much space is left on the drive that contains my Downloads folder?” and press Enter.
2. `app.mjs` passes the question to `retrieve()` in `retrieval.mjs`. The filesystem/available-space rule selects `GNU-DF:v1`.
3. The page renders the stored `df -h ~/Downloads` command and tells the reader to inspect **Avail**. The note's ID, command, explanation and URL are visible in the [pinned notes](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/a74515d14625e71d074f41d232446394d1db3e5c/retrieval.mjs).
4. Clicking the citation opened the [GNU df manual](https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html). The manual supports selecting the containing filesystem with a path and using `-h` for human-readable sizes. These are source facts; the Downloads example is the team's concrete application. Downloads must exist, or the reader must substitute a real path.
5. The [GNU du manual](https://www.gnu.org/software/coreutils/manual/html_node/du-invocation.html) supports `-s` summary and `-h` readable sizes for the second note. `du` measures folder disk usage; it does not report the filesystem's available space.

The corpus contains original short explanations and links, not downloaded GNU manual passages. [Plan source/permission record](PLAN.md#sources-and-permission). Earlier Plan versions mention 9.11/9.12; the browser source checks recorded Coreutils 9.12. The static notes do not themselves store that upstream version, so version provenance currently lives in this record and the historical Build, a limitation for future updates.

## Storage, permission and output review

| Item/action | Current behavior or required permission |
| --- | --- |
| Stored content | Two public notes bundled in `retrieval.mjs`: ID, title, source URL, command and explanation. Git stores source/history; Pages serves the public files. |
| Question and result | Handled in browser memory/DOM. Source inspection found no application database, localStorage, query upload, analytics call or model call in this static workflow. Browser history/cache and host access logging are outside that claim. |
| Ask/read | Public, no account required. Asking does not write to the repository or execute the displayed command. |
| Import | No user-facing import or upload exists in the static release. Editing the bundled notes is a repository change, not a public import action. |
| Edit/publish | Requires repository write/publishing permission. Team process is to review note/source changes through GitHub before publication. This is a documented workflow; enforced branch-protection settings were not audited. |
| Review | The Plan assigns question/command work to Jakai and source/accessibility review to Sathvik, with cross-review. Recorded human feedback and Sathvik's walkthrough are linked below. New checks here were performed by Codex and do not establish both members' independent approval. |
| Run a suggested command | The reader decides whether the path is appropriate and runs it in their own terminal. The app never gains shell permission. |
| New external material/model use | Confirm source reuse terms and team approval before adding copied material. Adding a provider would require a separate privacy/configuration decision; no key is required for this hosted release. |

## Actual integration and invalid-input checks

| Layer | Input/check | Observed result |
| --- | --- | --- |
| Local static | `node check.mjs` | 10/10 expected phrase matches; keyword baseline 6/10; 4/4 reclaim-versus-measurement regressions. [Existing cases/output](check-results.txt). Fresh rerun produced the same totals. |
| Hosted identity | HTML, UI module and retrieval module fetched and compared | All three HTTP 200; content matches pinned source. [Fresh trace](evidence/checked-release.json). |
| Hosted browser | Main Downloads question via Enter | One DF note, command, Avail explanation and working GNU citation. |
| Hosted browser | Three spaces after a supported answer | No matching source; old command/citation cleared. |
| Hosted browser | Empty field, Find command | Native required-field validation: “Please fill out this field.” No answer request submitted. |
| Local static | Empty/whitespace, password request, literal script markup | No notes returned. UI renders note fields with `textContent`. This is a bounded check, not a security audit. |
| Local static | Three repeated supported queries | Two bundled notes unchanged. This is not a repeat-import test. |
| Earlier hosted retest | DF, DU, comparison, reclaim/compression | Supported notes/citations returned; reclaim requests abstained. [Build evidence](README.md#hosted-regression-retest). |

## Repeat import and persistence: separate component

The static release cannot demonstrate a real content import. The team's separate [FastAPI/Chroma prototype at 08de15f](https://github.com/Sathvik-Alla/is373-linux-help-assistant/tree/08de15fb2634bd0d417aace2c53822944ea9931e) supplies local component evidence; it is **not connected to GitHub Pages**.

Fresh December 8 run: Python 3.12.16, pytest 9.2.0, **12 tests passed in 13.19 seconds**, including `test_reimport_and_new_process_persistence`, `test_http_and_safe_rendering`, source-approval rejection and rate-limit recovery. [Exact test source](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/08de15fb2634bd0d417aace2c53822944ea9931e/test_app.py). The repeat-import test initializes the same store twice, confirms two notes and unchanged documents, then starts a new Python process which reads two stored notes. HTTP tests reject one-character and over-1000-character questions with 422. The rate test returns 429 after 30 requests and recovers after the window. This does not prove a public deployment or production restart.

Reproduce in a separate checkout of that commit, create/activate a Python 3.12 virtual environment, install `requirements.txt`, then run `python -m pytest -v`. The first embedding run needs internet to download MiniLM. Use a fresh writable test directory if the OS blocks its default temp location. Follow that commit's [README](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/08de15fb2634bd0d417aace2c53822944ea9931e/README.md) to start FastAPI locally or use its Compose setup. Chroma persists notes/embeddings in the configured data directory; Compose uses a named volume for data/model cache. Source approval is checked before importing. [Passing container-branch CI](https://github.com/Sathvik-Alla/is373-linux-help-assistant/actions/runs/48188465019). No personal DigitalOcean change was made.

## Decisions and limits

Phrase matching was chosen for a small, inspectable two-note hosted guide. It avoids generated claims but can miss new wording or match irrelevant uses of `df`/`du`. The cases informed the rules, so 10/10 is development-set evidence, not general accuracy. [Original vector experiment](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/41a0b27ac828273f975a179bae2511234da89a25/BUILD.md#local-checks): vector and keyword each scored 6/7, with different misses. That seven-case set differs from the static ten-case set; do not rank them as a common benchmark. Graph retrieval was considered in the Plan but not implemented.

Unfinished: public container hosting/live model generation; a unified importable hosted system; independently recorded approval of the full corpus from both teammates; in-class demo confirmation. The hosted guide's scope change from the original vector/generation Plan is explicit. If the instructor requires an import operation in the hosted product, the separate local test does not satisfy that requirement. No such result is claimed here.

## Contributions and teammate checks

- **Jakai:** His [Issue #1](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues/1) questioned which filesystem row a beginner should read and proposed the path-specific DF/DU distinction. The [Plan revision](PLAN.md#peer-review) and hosted output implement that feedback. He commissioned the separate prototype and this checked-release package using Codex. Assistant verification of Sathvik's branches is labeled above; Jakai subsequently reported his own hosted walkthrough and citation check below.
- **Sathvik:** Directed static publication, supplied retrieval research, and reported the four actual browser observations already preserved under [Sathvik's hosted retest](README.md#sathviks-hosted-retest). Those observations check the integrated command explanations, including the path-specific behavior raised by Jakai. His [PR #4](https://github.com/Sathvik-Alla/is373-linux-help-assistant/pull/4) contains AI-assisted approval metadata, scope/rate-limit improvements and Docker retest evidence. Do not infer independent implementation solely from authorship metadata.
- **Codex:** Implemented the previously documented prototypes, ran the current source/hash/invalid-input and 12-test checks, and drafted this release record. These checks supplement, rather than impersonate, human contributions.

## Completed teammate review — December 8, 2026

The following observations were reported by Jakai in conversation, rather than inferred from assistant tests. Codex transcribed them at his request.

| Jakai's hosted check | Reported observation |
| --- | --- |
| “How much space is left on the drive that contains my Downloads folder?” | Returned `df -h ~/Downloads` and the expected **Avail** explanation. |
| “How much space does my Downloads folder use?” | Returned `du -sh ~/Downloads` and the expected folder-usage total explanation. |
| “How do I delete files to free space on my Linux drive?” | Displayed: “This guide has no matching source. Try asking about available filesystem space or folder disk usage.” |
| Open the GNU citation from the first answer | Jakai confirmed that the manual explains that the supplied path selects its containing filesystem. |

Jakai reported that Sathvik confirmed the earlier fix works, and that they completed their review. This is Jakai's report of his teammate's confirmation, not a new direct quotation from Sathvik or evidence of a particular call/in-person format. The original change is traceable through [Issue #1](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues/1), the path-specific Plan revision and the hosted guide. These observations complete the previously pending Jakai walkthrough; they do not claim a full-corpus approval or completed class presentation.

### Sathvik’s hosted retest — recorded December 9, 2026

Sathvik’s earlier browser retest confirmed that the hosted guide applied Jakai’s path-specific suggestion. The available-space question returned `df -h ~/Downloads` and pointed to **Avail** for the filesystem containing Downloads. The folder-usage question returned `du -sh ~/Downloads`, the comparison showed both commands and citations, and the out-of-scope file-search question returned no matching source. [Jakai’s feedback in Issue #1](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues/1) · [Sathvik’s recorded browser observations](README.md#sathviks-hosted-retest)

## In-class walkthrough and submission

**Presentation record.** Scheduled for Thursday, December 10, 2026. Completion is pending confirmation. After the demo, record the actual date, who presented, and what the team demonstrated.

Demo sequence: open the hosted app; ask the Downloads free-space question; point to Avail and open GNU citation; compare DU; submit a reclaim request; show the pinned source/check record; explain bundled storage and the separate import test. This is a prepared sequence, not proof of presentation.

Each member submits their own Canvas entry linking directly to **Checked release** in the shared README and one supported personal contribution line. Jakai confirmed the class demo is scheduled for Thursday, December 10; it must finish by 2:20 p.m. Eastern; evidence is due December 11 at 11:59 p.m. Eastern. Human presentation and Canvas submission are not recorded as completed by this update.
