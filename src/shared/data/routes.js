// Section order for the side menu. Each id is also the URL hash (#role, #news, …).
export const ROUTES = [
  { id: 'role', label: 'Your role' },
  { id: 'news', label: 'Latest news & research' },
  { id: 'standards', label: 'Standards & law' },
  { id: 'platforms', label: 'Web & mobile guides' },
  { id: 'checklists', label: 'Checklists' },
  { id: 'testing', label: 'Testing & tools' },
  { id: 'trends', label: 'Trends' },
  { id: 'resources', label: 'Resource library' },
  { id: 'invites', label: 'Invites', admin: true },
  { id: 'analytics', label: 'Analytics', admin: true }, // admins only
];

// Pages reached from the header rather than the side menu.
export const EXTRA_ROUTES = [
  { id: 'account', label: 'Your account' },
  // Opens Latest news and research on its Research tab (highlights that menu item).
  { id: 'research', label: 'Research', menu: 'news' },
];

export const DEFAULT_ROUTE = 'role';
