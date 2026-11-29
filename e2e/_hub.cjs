// Shared helpers for the browser tests now that the hub is invite-only.
//   signedIn(ctx)      starts every page already signed in (a stored session)
//   hubReply(route)    answers what an invited person's database would: access
//                      granted, and the hub's news and resources from the data
//                      files. Returns true if it answered, false to let the
//                      test's own handler decide.
//   invitedBase(page)  the lowest-priority catch-all (see below)
//   accessReply(route) answers only the access check, for a test's own catch-all
//   gateUser           the test person
const path = require('path');

const REF = 'hclfejkgjdidbxaevtcp';
const gateUser = {
  id: '11111111-2222-4333-8444-555555555555',
  aud: 'authenticated',
  role: 'authenticated',
  email: 'pat@example.com',
  identities: [{ id: '1' }],
};

async function signedIn(ctx, user = gateUser) {
  await ctx.addInitScript(
    ([ref, u]) => {
      const key = `sb-${ref}-auth-token`;
      if (localStorage.getItem(key) || sessionStorage.getItem('hub-test-signed-out')) return;
      const now = Math.floor(Date.now() / 1000);
      localStorage.setItem(
        key,
        JSON.stringify({
          access_token: 'test-token',
          token_type: 'bearer',
          expires_in: 3600,
          expires_at: now + 3600,
          refresh_token: 'r',
          user: u,
        }),
      );
    },
    [REF, user],
  );
}

let content;
async function loadContent() {
  if (content) return content;
  const root = path.resolve(__dirname, '..');
  const { NEWS } = await import(path.join(root, 'src/features/news/data/news.js'));
  const { RES } = await import(path.join(root, 'src/features/resource-library/data/resources.js'));
  content = {
    news: NEWS.map((n, i) => ({
      id: i + 1,
      published_on: n.date,
      date_label: n.label,
      topic_id: n.topic,
      tag: n.tag,
      title: n.title,
      body: n.body,
      means_lead: n.meansLead,
      means: n.means,
      sources_label: n.sourcesLabel,
      news_sources: n.sources.map((s, j) => ({ position: j + 1, label: s.label, url: s.href })),
    })),
    resources: RES.map((g, i) => ({
      id: i + 1,
      name: g.g,
      sort_order: i + 1,
      resources: g.items.map((it, j) => ({
        position: j + 1,
        title: it[0],
        url: it[1],
        description: it[2],
        resource_roles: it[3].map((r) => ({ library_role_id: r })),
      })),
    })),
  };
  return content;
}

const json = (route, body, status = 200) =>
  route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });

async function hubReply(route) {
  const url = route.request().url();
  if (url.includes('/rpc/has_access') || url.includes('/rpc/is_admin'))
    return json(route, true).then(() => true);
  if (route.request().method() === 'GET' && url.includes('/rest/v1/news_items')) {
    const c = await loadContent();
    return json(route, c.news).then(() => true);
  }
  if (route.request().method() === 'GET' && url.includes('/rest/v1/resource_groups')) {
    const c = await loadContent();
    return json(route, c.resources).then(() => true);
  }
  return false;
}

// The lowest-priority handler for a page: an invited person with an empty
// account. Register it FIRST; a test's own routes registered later win, and
// can hand a request back here with route.fallback().
async function invitedBase(page) {
  await page.route('**/rest/v1/**', async (route) => {
    if (await hubReply(route)) return;
    const req = route.request();
    const table = new URL(req.url()).pathname.split('/').pop();
    if (req.method() === 'GET') return json(route, table === 'profiles' ? null : []);
    return json(route, null, req.method() === 'POST' ? 201 : 200);
  });
}

// For a test's own catch-all handler: answer the access and admin checks, nothing else.
// The test person is on the list and an admin (sees Analytics).
const accessReply = (route) =>
  /\/rpc\/(has_access|is_admin)/.test(route.request().url())
    ? json(route, true).then(() => true)
    : null;

module.exports = { REF, gateUser, signedIn, hubReply, invitedBase, accessReply, loadContent };
