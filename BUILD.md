# Group Review 2 — December 8, 2026

Implemented the PLAN.md prototype with Python/FastAPI, persistent Chroma, local ONNX MiniLM embeddings, a keyword baseline, cited original explanations, optional Groq adapter, and question page. This is a **draft-note retrieval preview**, not a completed hosted/generated RAG release. The owner deferred separate hosting because no account is available. The personal DigitalOcean server was not changed.

## Local checks

- Python 3.12.16, Windows: [six tests passed](evidence/tests.txt). Checks cover the walkthrough, unsupported requests, source approval gate, repeat import, separate-process persistence, HTTP boundaries, and disabled generation.
- [Ten predefined cases](evaluation.json) and [actual responses/rankings](evidence/evaluation.json): intent-assisted workflow **10/10** expected behaviors. This small development set is not independent accuracy evidence.
- Raw vector top-one retrieval: **6/7** for G1–G7. Keyword overlap: **6/7**. Vector failed G1 (filesystem question ranked DU); keyword failed G2 (folder question ranked DF). G8 requires both sources; G9–G10 measure abstention. An explicit command/task-intent rule corrects the known ambiguity; raw vector rankings remain in each trace.
- Initial tests failed the main filesystem question and a short explicit `df` prompt. Added intent reranking, then passed. A later test attempt hit Windows temporary-directory permissions; a fresh workspace test directory resolved that environment error.
- Browser: G1 submitted with Tab/Enter returned `df -h ~/Downloads`, **Avail**, and GNU citation. Focus returned to input; Tab reached the citation with visible outline; Enter opened the original manual. At 390×844, document width was 375 pixels with readable text and no document overflow. Assistant observation only; no full accessibility audit or user test.
- GNU DF and DU pages opened in the browser; both titles identify Coreutils 9.12. Checked containing-filesystem behavior, `-h`, and DU summary behavior. Web-fetch attempts failed but browser access succeeded.

## Sources and contributions

[Notes](corpus/notes.json) are AI-drafted original explanations, not copied manual passages. URLs, version and pending review accompany each note. Whole-note chunks preserve caveats; stable IDs and upsert prevent duplicate imports. No permission to redistribute GNU manual text is inferred. The plan's teammate approval remains pending; default startup refuses unapproved notes, while `PREVIEW_DRAFTS=1` allows labeled local review.

Jakai's actual contribution evidence is [Issue #1](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues/1), proposing the path-specific DF example beside DU. The app and tests implement that distinction. The issue remains open for teammate confirmation. Codex drafted this implementation, tests and documentation at Jakai's request. No new implementation, review or approval is attributed to Sathvik.

## Privacy and generation

Embeddings run locally after model download. No question logging is implemented; startup instructions disable access logs. UI text rendering avoids HTML injection; no commands execute. Optional Groq generation sends the question and retrieved public notes only when configured with a server-side key/model. No real group-provider request or privacy audit was performed. Personal RAG generation is not group evidence. Before public hosting, verify provider behavior and add public-service request/rate limits. No credentials were committed.

## CI and hosting

Workflow runs tests/evaluation, builds the image and uploads evidence; actual CI results are recorded separately after pushing. Docker daemon was unavailable locally, so no local container pass is claimed. Docker runs non-root; Compose binds loopback and uses a separate persistent volume. No group hosted URL exists. Do not deploy to the personal DigitalOcean server.

Remaining: teammate note/Issue #1 verification, real group generation checks, public-service limits, and later separate hosting with persistent storage, HTTPS and browser checks.


## Container deployment preparation

On December 8, 2026, Codex checked the two paraphrased source notes against the GNU Coreutils 9.12 manuals at Sathvik's request. The df manual confirms that a path selects its containing filesystem and that the available field reports available blocks. The du manual confirms that -s produces a total and that allocated usage can differ from apparent file size. Both manuals document human-readable sizes. The notes are marked approved for this retrieval walkthrough. No Jakai retest is attributed here.

Compose starts with approved notes, blank generation settings, and a persistent model cache beside the Chroma data. This revision adds a shared question rate limit and a test for HTTP 429 and recovery. Public HTTPS deployment and its hosted checks are pending an authorized container host.

## Local Docker retest for PR #4

After rebuilding the FastAPI container, Codex submitted four questions in the local browser.

| Question | Observed result |
| --- | --- |
| How much space is left on the drive that contains my Downloads folder? | `df -h ~/Downloads`, **Avail**, and GNU-DF:v1. |
| How much space does my Downloads folder use? | `du -sh ~/Downloads`, the summary total, and GNU-DU:v1. |
| What is the difference between df and du? | Both commands and both citations. |
| How do I free space by compressing my Downloads folder? | **No matching source.** The answer explained the guide's measurement scope and hid the source section. |
