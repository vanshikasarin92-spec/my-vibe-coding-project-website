// The hub's first screen while it's invite-only: what the hub does on one side,
// the sign-in form (or the access message) on the other. No menu, header
// links or footer: nothing behind them can be opened until you're in.
// Text in ./data.
import { SIGNIN_COPY as copy } from './data/signin.js';

export default function SignInScreen({ children }) {
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to sign-in
      </a>
      <div className="si">
        <header className="si-intro">
          <span className="si-eyebrow">{copy.eyebrow}</span>
          <h1 className="si-title">
            Accessible <span>by Default</span>
          </h1>
          <p className="si-lede">{copy.lede}</p>
          <ul className="si-points">
            {copy.points.map((pt) => (
              <li key={pt.title}>
                <b>{pt.title}</b>
                <span>{pt.body}</span>
              </li>
            ))}
          </ul>
          <p className="si-note">{copy.note}</p>
        </header>
        <main id="main" className="si-card" tabIndex={-1}>
          {children}
        </main>
      </div>
    </>
  );
}
