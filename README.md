# Linux Help Assistant

Linux Help Assistant is an IS373 group project for students learning Ubuntu in an introductory Linux lab. The proposed tool answers plain-language questions with a Linux command, a short explanation, and a link to the original documentation.

**Current stage:** Review 1 Plan. See the [shared Plan](PLAN.md) for the proposed scope, task assignments, sources, and checks. A hosted demo is planned for Build.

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
