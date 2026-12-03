# Linux Help Assistant

Linux Help Assistant is an IS373 group project for students learning Ubuntu in an introductory Linux lab. The proposed tool answers plain-language questions with a Linux command, a short explanation, and a link to the original documentation.

**Current stage:** Review 1 Plan. See the [shared Plan](PLAN.md) for the proposed scope, task assignments, sources, and checks. A hosted demo is planned for Build.

## First use case

A student asks, “How much space is left on my Linux drive?” The planned answer suggests `df -h`, explains that the **Avail** column shows the space available on each listed filesystem, and links to the GNU manual. The guide will also explain when `du` is useful for checking how much space files and directories use. [GNU documentation for df](https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html) · [GNU documentation for du](https://www.gnu.org/software/coreutils/manual/html_node/du-invocation.html)

## How it will work

1. The team writes and reviews short explanations based on original documentation, recording the source URL and version for each note.
2. Vector search retrieves relevant notes for a student's question, even when the question uses different words from the documentation.
3. The assistant uses those notes to explain the command and cite its source. If the notes lack enough evidence, it says so.

The proposed stack is Python, FastAPI, and ChromaDB. The tool displays commands for students to review. It has no command execution, accounts, or file uploads in scope.

## Planned checks

The team will test ten questions and aim for at least nine correct outcomes, including citation accuracy and an appropriate response to an out-of-scope question. The Plan also describes keyboard navigation, phone layout, and privacy checks. A classmate's feedback and the team's decision are pending.

## Contributors

- [Jakai Fenner (@jakai211)](https://github.com/jakai211) drafted the initial proposal and owns question handling and command explanations.
- [Sathvik Alla (@Sathvik-Alla)](https://github.com/Sathvik-Alla) brought retrieval research into the Plan and owns source verification and accessibility.

Each teammate reviews the other's work.
