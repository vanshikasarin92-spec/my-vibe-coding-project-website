// Research ordering by role. Pure: no React, no storage.

// Splits the studies into the ones that matter most to this role (those that
// list it, the ones naming it first ahead) and the rest, each in data order.
// No role: everything, in data order.
export function forRole(studies, roleId) {
  if (!roleId) return { mine: [], rest: studies };
  const rank = (s) => (s.roles || []).indexOf(roleId);
  const mine = studies
    .map((s, i) => ({ s, i, r: rank(s) }))
    .filter((x) => x.r >= 0)
    .sort((a, b) => a.r - b.r || a.i - b.i)
    .map((x) => x.s);
  return { mine, rest: studies.filter((s) => rank(s) < 0) };
}
