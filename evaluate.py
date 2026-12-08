import json
import platform
from datetime import datetime, timezone
from pathlib import Path
from app import Guide

guide = Guide('data/evaluation', preview=True)
rows = []
for ident, question, expected in json.loads(Path('evaluation.json').read_text()):
    answer = guide.answer(question)
    vector, keyword = guide.rank(question), guide.keyword(question)
    actual = {s['id'] for s in answer['sources']}
    passed = (not actual if expected is None else len(actual) == 2 if expected == 'both' else actual == {expected})
    rows.append(dict(id=ident, question=question, expected=expected, passed=passed,
                     vector=vector, keyword=keyword, response=answer))
report = dict(checked_at=datetime.now(timezone.utc).isoformat(), python=platform.python_version(),
              scope='Local draft-note preview; real Chroma/MiniLM retrieval, no live generation or hosting',
              corpus_hash=guide.digest, note_count=guide.collection.count(),
              passed=sum(r['passed'] for r in rows), total=len(rows), rows=rows)
Path('evidence').mkdir(exist_ok=True)
Path('evidence/evaluation.json').write_text(json.dumps(report, indent=2)+'\n')
print(json.dumps({k:v for k,v in report.items() if k != 'rows'}, indent=2))
for row in rows:
    print(row['id'], row['passed'], 'vector', row['vector'][0]['id'], 'keyword', row['keyword'][0]['id'])
