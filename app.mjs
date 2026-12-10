import { retrieve } from "./retrieval.mjs?v=2";

const form = document.querySelector("#lookup");
const question = document.querySelector("#question");
const status = document.querySelector("#status");
const results = document.querySelector("#results");

function showResults() {
  const notes = retrieve(question.value);
  results.replaceChildren();
  status.textContent = notes.length
    ? notes.length === 1 ? "Showing one matching command below." : "Showing two matching commands below."
    : "No matching command. Try “Is my disk full?” or “How big is my Downloads directory?”";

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

for (const example of document.querySelectorAll("[data-example]")) {
  example.addEventListener("click", () => {
    question.value = example.textContent.trim();
    question.focus();
  });
}

for (const shortcut of document.querySelectorAll("[data-shortcut]")) {
  shortcut.addEventListener("click", () => {
    question.value = document.getElementById(shortcut.dataset.shortcut).textContent.trim();
    form.requestSubmit();
  });
}
