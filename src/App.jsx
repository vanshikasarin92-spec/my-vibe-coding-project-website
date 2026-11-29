// App shell: picks the feature page for the URL hash (#role, #news, …) and moves
// focus to its heading when the page changes.

import { useEffect, useRef } from 'react';
import Layout from './shared/components/Layout.jsx';
import { ROUTES, EXTRA_ROUTES, DEFAULT_ROUTE } from './shared/data/routes.js';
import { SITE } from './shared/data/site.js';
import { pageTitle } from './shared/logic/navigation.js';
import { useHashRoute } from './shared/hooks/useHashRoute.js';
import { usePageTracking } from './shared/hooks/usePageTracking.js';
import { useAccess } from './shared/hooks/useAccess.js';
import { canSeeHub, routesFor, allowedView, afterSignIn } from './shared/logic/access.js';
import NoAccess from './features/account/NoAccess.jsx';
import SignInScreen from './features/account/SignInScreen.jsx';
import YourRole from './features/your-role/YourRole.jsx';
import News, { NewsResearchTab } from './features/news/News.jsx';
import Standards from './features/standards/Standards.jsx';
import Platforms from './features/platforms/Platforms.jsx';
import Checklists from './features/checklists/Checklists.jsx';
import Testing from './features/testing/Testing.jsx';
import Trends from './features/trends/Trends.jsx';
import ResourceLibrary from './features/resource-library/ResourceLibrary.jsx';
import Account from './features/account/Account.jsx';
import Invites from './features/invites/Invites.jsx';
import Analytics from './features/analytics/Analytics.jsx';

const PAGES = {
  role: YourRole,
  news: News,
  standards: Standards,
  platforms: Platforms,
  checklists: Checklists,
  testing: Testing,
  research: NewsResearchTab,
  trends: Trends,
  resources: ResourceLibrary,
  account: Account,
  invites: Invites,
  analytics: Analytics,
};

// Hash routing (#role, #news, …) keeps links from the original hub working and
// needs no server configuration.
const ROUTE_IDS = Object.keys(PAGES);

// The menu item to highlight: a page reached from another one's tab (Research)
// highlights that page.
const menuItem = (id) => (EXTRA_ROUTES.find((r) => r.id === id) || {}).menu || id;

export default function App() {
  const view = useHashRoute(ROUTE_IDS, DEFAULT_ROUTE);
  const access = useAccess(); // invite-only: signed in and on the access list
  const open = canSeeHub(access.status);
  // Analytics is for admins only: hidden from the menu, and its address shows
  // the landing page (Your role) for everyone else.
  const menu = routesFor(ROUTES, access.isAdmin);
  const shown = allowedView(view, ROUTES, access.isAdmin, DEFAULT_ROUTE);
  usePageTracking(open ? shown : 'signin'); // anonymous page-view counts for #analytics
  const firstRender = useRef(true);

  // Right after signing in on the sign-in screen, go to the landing page (Your
  // role), unless the person followed a link to a particular page.
  const signingIn = useRef(false);
  useEffect(() => {
    if (access.status === 'signed-out') signingIn.current = true;
    else if (open && signingIn.current) {
      signingIn.current = false;
      const to = afterSignIn(window.location.hash, DEFAULT_ROUTE);
      if (to) window.location.hash = '#' + to;
    }
  }, [access.status, open]);

  useEffect(() => {
    document.title = open
      ? pageTitle([...ROUTES, ...EXTRA_ROUTES], shown, DEFAULT_ROUTE, SITE.name)
      : `Sign in · ${SITE.name}`;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    // Move focus to the new page's heading so keyboard and screen reader users land on it.
    const heading = document.querySelector('#main h2');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [shown, open]);

  if (!open) {
    return (
      <SignInScreen>
        {access.status === 'signed-out' ? (
          <Account gate />
        ) : (
          <NoAccess
            status={access.status}
            reason={access.reason}
            email={access.email}
            onRetry={access.retry}
          />
        )}
      </SignInScreen>
    );
  }

  const Page = PAGES[shown];
  return (
    <Layout view={menuItem(shown)} routes={menu}>
      <Page />
    </Layout>
  );
}
