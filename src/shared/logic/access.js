// Who sees the hub. Pure: no React, no network.
// The hub is invite-only: you must be signed in with an email on the access
// list (checked by the database, see the access_list migration).
//   'open'       no database configured (the offline copy): no gate
//   'checking'   still finding out
//   'signed-out' show the sign-in screen
//   'denied'     signed in, but the email isn't on the list
//   'error'      couldn't find out; show an error with Retry
//   'granted'    show the hub
export function accessStatus(authStatus, check) {
  if (authStatus === 'unavailable') return 'open';
  if (authStatus === 'loading') return 'checking';
  if (authStatus === 'error') return 'error';
  if (authStatus !== 'signed-in') return 'signed-out';
  if (!check || check.status === 'loading') return 'checking';
  if (check.status === 'error') return 'error';
  return check.data === true ? 'granted' : 'denied';
}

export const canSeeHub = (status) => status === 'open' || status === 'granted';

// Pages only admins see (marked `admin: true` in the route list).
export function routesFor(routes, isAdmin) {
  return routes.filter((r) => isAdmin || !r.admin);
}

// The page to show: an admin-only page asked for by someone else shows the
// landing page instead.
export function allowedView(view, routes, isAdmin, landing) {
  const r = routes.find((x) => x.id === view);
  return r && r.admin && !isAdmin ? landing : view;
}

// Where to go right after signing in on the sign-in screen: the landing page,
// unless the person followed a link to a particular page.
export function afterSignIn(hash, landing) {
  const h = (hash || '').replace(/^#/, '');
  return !h || h === 'account' ? landing : null;
}
