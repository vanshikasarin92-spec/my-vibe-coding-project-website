// Whether this person may see the hub: signed in, and on the access list;
// and whether they're an admin (Analytics).
// Re-checked whenever a different person signs in. retry() asks again.
import { useAuth } from './useAuth.jsx';
import { useRemote } from './useRemote.js';
import { fetchAccess, fetchAdmin } from '../lib/access.js';
import { accessStatus } from '../logic/access.js';

export function useAccess() {
  const auth = useAuth();
  const userId = auth.status === 'signed-in' && auth.user ? auth.user.id : null;
  const check = useRemote(() => (userId ? fetchAccess() : { data: null, error: null }), [userId]);
  const status = accessStatus(auth.status, userId ? check : null);
  // Admins see Analytics. Asked once access is granted; anything but a clear
  // yes (still asking, an error) counts as not an admin.
  const granted = status === 'granted';
  const admin = useRemote(
    () => (granted ? fetchAdmin() : { data: false, error: null }),
    [userId, granted],
  );
  return {
    status,
    isAdmin: granted && admin.status === 'ready' && admin.data === true,
    email: auth.user ? auth.user.email : '',
    // Why an 'error': the sign-in check itself ('auth') or the access check ('access').
    reason: auth.status === 'error' ? 'auth' : 'access',
    retry: auth.status === 'error' ? auth.retry : check.retry,
  };
}
