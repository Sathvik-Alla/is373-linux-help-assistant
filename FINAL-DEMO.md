# Final demo — Linux Help Assistant

**Sathvik Alla and Jakai Fenner · IS373**

[Open the hosted guide](https://sathvik-alla.github.io/is373-linux-help-assistant/) · [Sathvik’s portfolio article draft](PORTFOLIO-ARTICLE.md) · [Release evidence](CHECKED-RELEASE.md)

## Walk through one answer

1. Introduce an Ubuntu lab student who needs to know whether the filesystem containing Downloads has room for another file. Enter “How much space is left on the drive that contains my Downloads folder?”
2. Show `df -h ~/Downloads` and **Avail**. Trace the output from GNU’s public manual to the team-authored note `GNU-DF:v1`, then through the browser’s phrase rules to the answer and source link. The team stores its explanation and the source URL together. [Source and permission record](PLAN.md#sources-and-permission) · [Stored note and matching rules](retrieval.mjs)
3. Open the citation from the result. Point to the manual’s explanation of path arguments and `-h`, then find `avail` in the output fields. The student should check that Downloads exists and is the folder they mean. If they want to measure the folder itself, the companion `du` answer fits that task. [GNU `df` manual](https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html)
4. Ask “How can I free space on my Linux drive?” and show the no-match result. The earlier guide could treat a request to reclaim space as a request to measure it. The improved scope rules withhold a command for this prompt. [Build retest](README.md#hosted-regression-retest)

## Explain the retrieval decision and show the check

The local FastAPI/Chroma prototype tested MiniLM vectors and keyword overlap. Each selected the expected first result on six of seven questions, with different misses. Raw vector search ranked folder usage first on an available-space question. Graph search was considered during planning. The hosted two-note guide uses phrase rules and displays the team’s stored explanations. On the hosted guide’s development cases, phrase matching scored 10/10 and keyword counts scored 6/10. The vector experiment used a different set. [Local prototype](CHECKED-RELEASE.md#repeat-import-and-persistence-separate-component) · [Vector experiment](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/41a0b27ac828273f975a179bae2511234da89a25/BUILD.md#local-checks)

On December 9, Codex reran `node check.mjs` on the final branch baseline. The phrase cases passed 10/10 and the measurement-versus-reclaiming cases passed 4/4. In a fresh hosted check, the available-space prompt returned the `df` note and **Avail**, the folder-usage prompt returned the `du` note, and the reclaiming prompt returned no match. The GNU `df` manual supported the path and available-space explanation. [Check script](check.mjs) · [Recorded baseline](check-results.txt)

## Show the peer change and name the remaining work

- **Jakai** drafted the proposal, worked on command explanations and the local vector prototype, and flagged the multiple-filesystem ambiguity. He reported seeing the revised command and verifying its citation in the hosted guide. [Peer issue #1](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues/1) · [Teammate follow-up](CHECKED-RELEASE.md#completed-teammate-review--december-8-2026)
- **Sathvik** brought retrieval research into the Plan and checked the hosted space, folder-usage, comparison and out-of-scope results. Codex prepared this final record and reran the checks above. [Plan](PLAN.md) · [Review 4 evidence](README.md#improve)
- **Pending evidence.** An uncoached classmate’s first attempt, any resulting fix, and the same classmate’s retry are still pending in the Review 4 record. The vector prototype and repeat-import evidence are local. The public guide covers two notes, so unfamiliar phrasing and tasks beyond disk-space measurement can exceed its scope. [Review 4 observation](README.md#review-4-classmate-observation-and-retry-pending)

### Jakai's Downloads walkthrough evidence

Jakai flagged the ambiguity in choosing a row from plain `df -h` output and proposed showing `df -h ~/Downloads` beside `du -sh ~/Downloads`. He also worked on the separate local retrieval prototype. [Walkthrough feedback](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues/1) · [Guide code implementing the feedback](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/a74515d14625e71d074f41d232446394d1db3e5c/retrieval.mjs#L1-L16) · [Jakai's local prototype commit](https://github.com/Sathvik-Alla/is373-linux-help-assistant/commit/41a0b27ac828273f975a179bae2511234da89a25)

On December 8, Jakai asked the hosted guide, “How much space is left on the drive that contains my Downloads folder?” He expected `df -h ~/Downloads` and an explanation pointing to **Avail** for that filesystem. The guide showed both. He opened the GNU citation and confirmed that supplying a path selects the filesystem containing it. He tested the hosted static checked release with runtime pinned to `a74515d`. [Tested version](https://github.com/Sathvik-Alla/is373-linux-help-assistant/tree/a74515d14625e71d074f41d232446394d1db3e5c) · [Recorded walkthrough](https://github.com/Sathvik-Alla/is373-linux-help-assistant/commit/4afbb4475bcd56c42ef51a82f6b2450324f1bce5)

## Group Improve classmate check

Give a classmate the live guide and this task: “Use the guide to find which value tells you how much space is left on the drive containing Downloads, then show where the source supports your answer.” Withhold hints about the command, column, and citation. Let the classmate choose how to use the guide.

Record the first attempt before making a change. Capture the build tested, what the classmate tried, the first point of confusion, and whether they found the correct value and source. Link the resulting fix, then give the same classmate the same task without coaching. Record what changed in their behavior and whether they completed both parts. The December 8 teammate retest remains documented separately.

## Final audit regression checks

The guide now explains its two tasks before the search field and labels Downloads as an example path. The expanded local suite passes all ten original retrieval cases and all eight regression cases. It recognizes “Is my disk full?” and available-space questions about a path such as `/home`, finds the folder-usage note for `/var/log`, and withholds a result for the weather question that happens to contain “DF.” The displayed command remains an example with instructions to substitute the actual path. [Regression script](check.mjs)
