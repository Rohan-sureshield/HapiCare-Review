import { Link } from '../../lib/router';
import { modules } from '../../data/modules';
import { solutions } from '../../data/solutions';
import { LEGAL_LINKS, SHOW_COMPARE } from '../../config/site';
import { Logo } from './Logo';

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Logo height={32} />
            <p>
              Software for medical staff operations: onboarding and credentialing workflows, policy attestations, staff
              education and medical directives, in one connected platform.
            </p>
            <Link to="/request-demo" className="btn btn--secondary btn--sm">
              <span>Request a demo</span>
            </Link>
          </div>

          <div>
            <h2 className="site-footer__h">Platform</h2>
            <ul>
              <li>
                <Link to="/platform">Overview</Link>
              </li>
              {modules.map((m) => (
                <li key={m.slug}>
                  <Link to={`/platform/${m.slug}`}>{m.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/integrations">Integrations</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="site-footer__h">Who it’s for</h2>
            <ul>
              {solutions.map((s) => (
                <li key={s.slug}>
                  <Link to={`/solutions/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
            <h2 className="site-footer__h site-footer__h--spaced">Company</h2>
            <ul>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/request-demo">Contact sales</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="site-footer__h">Resources</h2>
            <ul>
              <li>
                <Link to="/resources/faqs">FAQs</Link>
              </li>
              <li>
                <Link to="/resources">Insights</Link>
              </li>
              {SHOW_COMPARE && (
                <li>
                  <Link to="/compare">Compare vendors</Link>
                </li>
              )}
            </ul>
          </div>

        </div>

        <div className="site-footer__base">
          <p>© {year} HapiCare. All rights reserved.</p>
          <ul>
            <li>
              <Link to={LEGAL_LINKS.privacy}>Privacy Policy</Link>
            </li>
            <li>
              <Link to={LEGAL_LINKS.terms}>Terms of Service</Link>
            </li>
            <li>
              <button
                type="button"
                className="site-footer__replay"
                onClick={() => (window as unknown as { hcIntro?: { replay: () => void } }).hcIntro?.replay()}
              >
                Replay intro
              </button>
            </li>
          </ul>
          <p className="site-footer__note">
            Product visuals on this site are illustrations using fictional sample data. Competitor names are trademarks
            of their respective owners and are used for comparison only.
          </p>
        </div>
      </div>
    </footer>
  );
}
