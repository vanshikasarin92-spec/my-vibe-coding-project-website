// The research list for the person's role (chosen on Your role, kept in this
// browser and in their account).
import { useMemo } from 'react';
import { readJSON, KEYS } from '../../../shared/lib/storage.js';
import { STUDIES } from '../data/research.js';
import { RA_R } from '../../your-role/data/roles.js';
import { forRole } from '../logic/research.js';

export function useResearch() {
  const roleId = (readJSON(KEYS.profile, null) || {}).role || null;
  const role = roleId && RA_R[roleId] ? roleId : null;
  return useMemo(
    () => ({ role, roleName: role ? RA_R[role].en.name : '', ...forRole(STUDIES, role) }),
    [role],
  );
}
