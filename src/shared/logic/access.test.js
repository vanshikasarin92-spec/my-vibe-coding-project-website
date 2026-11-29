// Unit tests for who sees the hub.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { accessStatus, canSeeHub, routesFor, allowedView, afterSignIn } from './access.js';

test('no database (offline copy): no gate', () => {
  assert.equal(accessStatus('unavailable'), 'open');
  assert.equal(canSeeHub('open'), true);
});

test('signed out sees the sign-in screen, never the hub', () => {
  assert.equal(accessStatus('signed-out'), 'signed-out');
  assert.equal(canSeeHub('signed-out'), false);
});

test('signed in: only a confirmed yes from the database opens the hub', () => {
  assert.equal(accessStatus('signed-in', { status: 'loading' }), 'checking');
  assert.equal(accessStatus('signed-in', { status: 'ready', data: true }), 'granted');
  assert.equal(accessStatus('signed-in', { status: 'ready', data: false }), 'denied');
  assert.equal(accessStatus('signed-in', { status: 'ready', data: null }), 'denied');
  assert.equal(accessStatus('signed-in', { status: 'error' }), 'error');
  assert.equal(canSeeHub('denied'), false);
  assert.equal(canSeeHub('error'), false);
});

test('auth still loading or failing never shows the hub', () => {
  assert.equal(accessStatus('loading'), 'checking');
  assert.equal(accessStatus('error'), 'error');
});

const ROUTES = [{ id: 'role' }, { id: 'news' }, { id: 'analytics', admin: true }];

test('admin-only pages are hidden from everyone else', () => {
  assert.deepEqual(
    routesFor(ROUTES, false).map((r) => r.id),
    ['role', 'news'],
  );
  assert.equal(routesFor(ROUTES, true).length, 3);
  assert.equal(allowedView('analytics', ROUTES, false, 'role'), 'role');
  assert.equal(allowedView('analytics', ROUTES, true, 'role'), 'analytics');
  assert.equal(allowedView('news', ROUTES, false, 'role'), 'news');
});

test('signing in lands on the landing page unless a page was asked for', () => {
  assert.equal(afterSignIn('', 'role'), 'role');
  assert.equal(afterSignIn('#account', 'role'), 'role');
  assert.equal(afterSignIn('#news', 'role'), null);
});
