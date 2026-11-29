// Account page text.

export const ACCOUNT_COPY = {
  heading: 'Your account',
  intro:
    'Your role, completed actions and checklist ticks are saved to your account and follow you across devices.',
  gateHeading: 'Sign in to Accessible by Default',
  gateIntro:
    'This hub is for invited Design & Engineering colleagues. Log in, or choose Sign up to create your password if your email has been added.',
  noAccessHeading: "You don't have access yet",
  noAccessBody: (email) =>
    `You're signed in as ${email}, but this hub is invite-only and that email isn't on the access list. Ask the hub owner to add it, then select Check again.`,
  checkAgain: 'Check again',
  accessChecking: 'Checking your access…',
  accessFail: "We couldn't check your access. Check your connection and try again.",
  modes: { login: 'Log in', signup: 'Sign up' },
  modeLegend: 'I want to',
  email: 'Email',
  password: 'Password',
  passwordHint: { login: '', signup: 'At least 8 characters. Pasting and password managers work.' },
  showPassword: 'Show password',
  submit: { login: 'Log in', signup: 'Create account' },
  busy: { login: 'Logging in…', signup: 'Creating your account…' },
  retry: 'Retry',
  errorSummary: 'Fix the following:',
  authCheckFail: "We couldn't check whether you're signed in. Check your connection and try again.",
  errors: {
    emailMissing: 'Enter your email address.',
    emailFormat: 'Enter an email address like name@canadapost.ca.',
    passwordMissing: 'Enter your password.',
    passwordShort: 'Use at least 8 characters.',
    badLogin: "That email and password don't match an account. Check them, or sign up.",
    notConfirmed: 'Confirm your email first: open the link we sent you, then log in.',
    exists: 'There is already an account with that email. Log in instead.',
    weakPassword: 'Choose a longer or less common password.',
    rateLimited: 'Too many attempts right now. Wait a few minutes and try again.',
    notListed:
      "That email isn't on the hub's access list, so an account can't be created. Ask the hub owner to add it.",
    emailRejected: "That email address can't be used to sign up. Use your work email address.",
    emailNotSent:
      "We couldn't send the confirmation email, so the account wasn't created. Try again later, or contact the hub team.",
    network: "Couldn't reach the server. Check your connection and try again.",
    unknown: 'Something went wrong. Try again.',
  },
  checkEmail: (email) =>
    `Check your email. We sent a confirmation link to ${email}. Open it, then log in here.`,
  checking: 'Checking whether you are signed in…',
  unavailable:
    'Accounts are not available right now. Everything still works and is saved in this browser.',
  signedInAs: 'Signed in as',
  savedHeading: 'Saved to your account',
  savedLoading: 'Loading what is saved…',
  savedError: "Couldn't load what is saved to your account.",
  emptyTitle: 'Nothing saved yet.',
  emptyMessage:
    'Pick your role and do your first action. It will be saved here and follow you to other devices.',
  getStarted: 'Get started',
  savedRole: 'Role',
  savedNone: 'Not chosen yet',
  savedActions: 'Actions done',
  savedTicks: 'Checklist items ticked',
  privacy:
    'Only you can see these records. Each one is tied to your account and the database refuses anyone else.',
  logOut: 'Log out',
  loggedOut: 'You are logged out. Log in again to use the hub.',
};
