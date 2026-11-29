// Unit tests for research ordering by role.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { forRole } from './research.js';

const S = [
  { title: 'a', roles: ['lead', 'dev'] },
  { title: 'b', roles: ['dev'] },
  { title: 'c', roles: ['proc'] },
  { title: 'd', roles: ['qa', 'dev'] },
];
const t = (xs) => xs.map((x) => x.title).join('');

test('role first: items naming the role first lead, then the others for it', () => {
  const r = forRole(S, 'dev');
  assert.equal(t(r.mine), 'bad');
  assert.equal(t(r.rest), 'c');
});

test('no role: everything in order, nothing singled out', () => {
  const r = forRole(S, null);
  assert.equal(t(r.mine), '');
  assert.equal(t(r.rest), 'abcd');
});

test('a role nothing names: everything under the rest', () => {
  assert.equal(t(forRole(S, 'des').rest), 'abcd');
});
