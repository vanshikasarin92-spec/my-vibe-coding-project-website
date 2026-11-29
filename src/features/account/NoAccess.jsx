// Gate screens other than sign-in: checking access, signed in but not on the
// access list, and an access check that failed. Text in ./data.
import { ACCOUNT_COPY as copy } from './data/copy.js';
import { useAccount } from './hooks/useAccount.js';
import { Skeleton, ErrorState } from '../../shared/components/StateViews.jsx';

export default function NoAccess({ status, reason, email, onRetry }) {
  const { busy, logOut } = useAccount();
  if (status === 'checking') {
    return (
      <section className="view" aria-labelledby="h-gate">
        <h2 id="h-gate" className="vh">
          {copy.gateHeading}
        </h2>
        <Skeleton label={copy.accessChecking} rows={2} lines={2} />
      </section>
    );
  }
  if (status === 'error') {
    return (
      <section className="view" aria-labelledby="h-gate">
        <div className="view-head">
          <h2 id="h-gate">{copy.gateHeading}</h2>
        </div>
        <ErrorState
          message={reason === 'auth' ? copy.authCheckFail : copy.accessFail}
          onRetry={onRetry}
          focusAfterRetry="#h-gate"
        />
      </section>
    );
  }
  return (
    <section className="view" aria-labelledby="h-gate">
      <div className="view-head">
        <h2 id="h-gate">{copy.noAccessHeading}</h2>
        <p className="lede">{copy.noAccessBody(email)}</p>
      </div>
      <div className="btn-group">
        <button type="button" className="btn primary" onClick={onRetry}>
          {copy.checkAgain}
        </button>
        <button type="button" className="btn" onClick={logOut} disabled={busy}>
          {copy.logOut}
        </button>
      </div>
    </section>
  );
}
