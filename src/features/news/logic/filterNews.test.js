// Unit tests for the news filter.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newsByTopic } from './filterNews.js';
import { filtersWithNews } from './filterNews.js';

test('news filter keeps one topic, or everything for all', () => {
  const items = [{ topic: 'a' }, { topic: 'b' }];
  assert.equal(newsByTopic(items, 'a').length, 1);
  assert.equal(newsByTopic(items, 'all').length, 2);
});

test('topic filters with no news are hidden; All always shows', () => {
  const F = [{ id: 'all' }, { id: 'canada' }, { id: 'mobile' }, { id: 'law' }];
  const ids = (xs) => xs.map((f) => f.id).join(',');
  assert.equal(ids(filtersWithNews(F, [{ topic: 'mobile' }, { topic: 'law' }])), 'all,mobile,law');
  assert.equal(ids(filtersWithNews(F, [])), 'all');
});
