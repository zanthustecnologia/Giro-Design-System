import assert from 'node:assert/strict';
import { test } from 'node:test';

import { mainProblems } from './ensure-main.mjs';

const ok = { branch: 'main', dirty: false, behind: 0, ahead: 0 };

test('na main, limpa e igual à origin: pode seguir', () => {
  assert.deepEqual(mainProblems(ok), []);
});

test('na developer: para e diz de onde o release sai', () => {
  const [problem] = mainProblems({ ...ok, branch: 'developer' });
  assert.match(problem, /developer.*main/);
});

test('fora da main, não compara com a origin/main', () => {
  assert.equal(mainProblems({ branch: 'developer', dirty: false, behind: 5, ahead: 400 }).length, 1);
});

test('sem branch (HEAD solto): para', () => {
  assert.equal(mainProblems({ ...ok, branch: '' }).length, 1);
});

test('mudança pendente, atrás e à frente da origin: um aviso para cada', () => {
  const problems = mainProblems({ branch: 'main', dirty: true, behind: 2, ahead: 1 });
  assert.equal(problems.length, 3);
  assert.match(problems[1], /2 commit\(s\) atrás/);
  assert.match(problems[2], /1 commit\(s\).*push/);
});
