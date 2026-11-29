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
