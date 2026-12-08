const form = document.querySelector('#ask');
const question = document.querySelector('#question');
const button = form.querySelector('button');
const status = document.querySelector('#status');
const resultPanel = document.querySelector('#result');
const answer = document.querySelector('#answer');
const notice = document.querySelector('#notice');
const sourceSection = document.querySelector('#source-section');
const sourceList = document.querySelector('#sources');

form.addEventListener('submit', async event => {
  event.preventDefault();
  button.disabled = true;
  resultPanel.hidden = true;
  status.textContent = 'Finding evidence…';

  try {
    const response = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: question.value }),
    });
    if (response.status === 429) {
      throw new Error('Too many questions. Wait a minute and try again.');
    }
    if (!response.ok) {
      throw new Error('Request failed. Check your question and try again.');
    }

    const result = await response.json();
    const hasSources = result.sources.length > 0;
    answer.textContent = result.answer;
    notice.textContent = result.notice || '';
    notice.hidden = !notice.textContent;
    sourceList.replaceChildren();
    sourceSection.hidden = !hasSources;

    for (const source of result.sources) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = source.url;
      link.textContent = `${source.id} — ${source.title}`;
      item.append(link);
      sourceList.append(item);
    }

    resultPanel.hidden = false;
    status.textContent = hasSources ? 'Answer ready.' : 'No matching source.';
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
    question.focus();
  }
});
