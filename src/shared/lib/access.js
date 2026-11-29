// Asks the database whether the signed-in person is on the access list.
// Resolves to { data: true|false, error } within the time limit; never throws.
import { supabase } from './supabase.js';
import { request } from './request.js';

export function fetchAccess() {
  if (!supabase)
    return Promise.resolve({ data: null, error: { message: 'Supabase is not configured.' } });
  return request(supabase.rpc('has_access'));
}

// Is the signed-in person a hub admin (sees Analytics)? Same shape as above.
export function fetchAdmin() {
  if (!supabase)
    return Promise.resolve({ data: null, error: { message: 'Supabase is not configured.' } });
  return request(supabase.rpc('is_admin'));
}
