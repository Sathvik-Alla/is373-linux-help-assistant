import { retrieve } from "./retrieval.mjs";

const form = document.querySelector("#lookup");
const question = document.querySelector("#question");
const status = document.querySelector("#status");
const results = document.querySelector("#results");

function showResults() {
  const notes = retrieve(question.value);
  results.replaceChildren();
  status.textContent = notes.length
    ? `${notes.length} source note${notes.length === 1 ? "" : "s"} found.`
    : "This guide has no matching source. Try asking about available filesystem space or folder disk usage.";

  for (const note of notes) {
    const article = document.createElement("article");
    const title = document.createElement("h2");
    title.textContent = note.title;
    const command = document.createElement("code");
    command.textContent = note.command;
    const explanation = document.createElement("p");
    explanation.textContent = note.explanation;
    const citation = document.createElement("a");
    citation.href = note.url;
    citation.textContent = `GNU Coreutils manual · ${note.id}`;
    article.append(title, command, explanation, citation);
    results.append(article);
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  showResults();
});

for (const example of document.querySelectorAll("[data-question]")) {
  example.addEventListener("click", () => {
    question.value = example.dataset.question;
    showResults();
  });
}
