import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { notes, retrieve } from './retrieval.mjs';

// Read-only verification: no publication, imports, or production writes.
const base = 'https://sathvik-alla.github.io/is373-linux-help-assistant/';
const release = 'a74515d14625e71d074f41d232446394d1db3e5c';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const report = { checkedAt: new Date().toISOString(), release, base, assets: [], invalid: [] };
for (const file of ['index.html', 'app.mjs', 'retrieval.mjs']) {
  const response = await fetch(new URL(file, base), { signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200);
  const hosted = Buffer.from(await response.arrayBuffer());
  // Git checkouts on Windows may convert line endings; compare canonical LF text.
  const local = (await readFile(new URL(file, import.meta.url), 'utf8')).replace(/\r\n/g, '\n');
  const served = hosted.toString('utf8').replace(/\r\n/g, '\n');
  report.assets.push({ file, status: response.status, localLfSha256: sha(local), hostedLfSha256: sha(served), matches: local === served });
  assert.equal(served, local, `${file}: hosted version differs from checked source`);
}
const before = JSON.stringify(notes);
for (const question of ['', '   ', 'How do I reset my password?', '<script>alert(1)</script>']) {
  const actual = retrieve(question).map(note => note.id);
  assert.deepEqual(actual, []);
  report.invalid.push({ question, actual });
}
for (let i = 0; i < 3; i++) retrieve('How much room is left on my Linux drive?');
assert.equal(JSON.stringify(notes), before);
report.storage = { bundledNotes: notes.length, unchangedAfterRepeatedQueries: true, contentImport: 'No content-import endpoint in the static release; repeated query is not an import test.' };
await mkdir(new URL('evidence/', import.meta.url), { recursive: true });
await writeFile(new URL('evidence/checked-release.json', import.meta.url), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
