// Latest news items. Newest first. Standards and Canadian regulation updates live
// on the Standards & law page, not here. Each item ends with what it means for the team.
// `topic` drives both the News filter and which roles see the item as "new" on a return visit.

export const NEWS_FILTERS = [
  {
    id: 'all',
    label: 'All',
  },
  {
    id: 'canada',
    label: 'Canada',
  },
  {
    id: 'standards',
    label: 'Standards',
  },
  {
    id: 'law',
    label: 'Other law & enforcement',
  },
  {
    id: 'mobile',
    label: 'Mobile platforms',
  },
  {
    id: 'research',
    label: 'Research',
  },
];

export const NEWS = [
  {
    date: '2026-09-16',
    label: '16 Sep 2026',
    topic: 'research',
    tag: 'Research',
    title: 'AI speeds up building faster than it speeds up accessibility testing',
    body: "Level Access's eighth State of Digital Accessibility report found about 80% of accessibility professionals now use AI, but only around 30% say it has helped their QA and testing. Applause's 2026 report found 78% of organisations use AI for accessibility work, with 90% combining it with manual testing.",
    meansLead: 'For us:',
    means:
      "AI-generated UI still needs manual keyboard and screen reader passes. Treat AI output like a new contributor's pull request.",
    sourcesLabel: 'Sources:',
    sources: [
      {
        label: 'Level Access',
        href: 'https://www.levelaccess.com/news/press-releases-news/level-access-research-finds-broad-ai-adoption-isnt-closing-the-accessibility-gap/',
      },
      {
        label: 'Applause report coverage',
        href: 'https://digiworld.news/news/72472/enhancing-digital-accessibility-through-ai-insights-from-applauses-2026-report',
      },
    ],
  },
  {
    date: '2026-07-08',
    label: '8 Jul 2026',
    topic: 'law',
    tag: 'Other law & enforcement',
    title: 'US digital accessibility lawsuits on pace for a record year',
    body: "UsableNet's midyear report projects about 6,176 website and app lawsuits in the US in 2026, nearly 20% above 2025. About two in three website suits target companies under $50M in revenue, and app lawsuits are a growing share.",
    meansLead: 'For us:',
    means:
      'relevant for any product sold into the US. Checkout, sign-in and account flows are the usual targets.',
    sourcesLabel: 'Sources:',
    sources: [
      {
        label: 'Stacker (UsableNet and Seyfarth data)',
        href: 'https://stacker.com/stories/small-business/website-accessibility-lawsuits-are-rising-and-smaller-businesses-are',
      },
    ],
  },
  {
    date: '2026-06-16',
    label: '16 Jun 2026',
    topic: 'mobile',
    tag: 'Mobile platforms',
    title: 'Android 17 ships with accessibility API restrictions and large-screen changes',
    body: "Android 17 (API level 37) blocks apps that aren't genuine accessibility tools from using the Accessibility API under Advanced Protection Mode. Apps targeting API 37 can no longer lock orientation or disable resizing on large screens.",
    meansLead: 'For us:',
    means: 'test layouts in landscape and on tablets and foldables at large font sizes.',
    sourcesLabel: 'Sources:',
    sources: [
      {
        label: 'Google I/O 2026',
        href: 'https://io.google/2026/explore/technical-session-5',
      },
      {
        label: 'Techlomedia',
        href: 'https://techlomedia.in/2026/06/google-rolls-out-android-17-focusing-on-ai-productivity-and-privacy-124732/',
      },
    ],
  },
  {
    date: '2026-05-19',
    label: '19 May 2026',
    topic: 'mobile',
    tag: 'Mobile platforms',
    title: 'Apple previews AI-powered accessibility features for its 27 releases',
    body: 'Apple announced Apple Intelligence upgrades to VoiceOver, Magnifier, Voice Control (including natural-language commands) and Accessibility Reader, plus generated subtitles and power wheelchair control with Apple Vision Pro.',
    meansLead: 'For us:',
    means:
      "AI image descriptions don't replace our own labels. Voice Control works best when visible labels match accessible names.",
    sourcesLabel: 'Sources:',
    sources: [
      {
        label: 'Apple Newsroom',
        href: 'https://www.apple.com/newsroom/2026/05/apple-unveils-new-accessibility-features-and-updates-with-apple-intelligence/',
      },
    ],
  },
  {
    date: '2026-05-01',
    label: 'May 2026',
    topic: 'mobile',
    tag: 'Mobile platforms',
    title: 'Apple pushes developers to prepare Accessibility Nutrition Labels',
    body: "App Store product pages show which accessibility features an app supports. A feature can only be claimed if users can complete all of the app's common tasks with it. Labels are optional today; Apple says they will become required for new apps and updates.",
    meansLead: 'For us:',
    means:
      'the same common-task audit feeds the ACA mobile app conformity assessment due in December 2028.',
    sourcesLabel: 'Sources:',
    sources: [
      {
        label: 'App Store Connect Help',
        href: 'https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels',
      },
    ],
  },
  {
    date: '2026-02-28',
    label: 'Feb 2026',
    topic: 'research',
    tag: 'Research',
    title: 'WebAIM Million 2026: the web got less accessible',
    body: '95.9% of the top million home pages failed, averaging 56.1 errors per page. The most common failures were low-contrast text (83.9% of pages), missing alt text (53.1%), missing form labels (51%), empty links (46.3%) and empty buttons (30.6%). Pages with ARIA averaged 59.1 errors versus 42 without.',
    meansLead: 'For us:',
    means:
      'the top five failures are all catchable in design review and automated CI. More ARIA is not better ARIA.',
    sourcesLabel: 'Source:',
    sources: [
      {
        label: 'WebAIM Million',
        href: 'https://webaim.org/projects/million/',
      },
    ],
  },
];
