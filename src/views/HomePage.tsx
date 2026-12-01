import type { CSSProperties } from 'react';
import { Link } from '../lib/router';
import { SHOW_COMPARE } from '../config/site';
import { Icon } from '../components/ui/Icon';
import { SuiteNetwork } from '../components/visuals/SuiteNetwork';
import { PlatformStory } from '../components/home/PlatformStory';
import { FinalCta, LifecycleLine, ScrollWords } from '../components/home/HomeMotion';
import { AudienceTabs } from '../components/home/AudienceTabs';
import { faqs } from '../data/faqs';

const d = (n: number) => ({ ['--d' as string]: n }) as CSSProperties;

const marquee = [
  'Applications',
  'Checklists',
  'Verification',
  'Committee review',
  'Privileging',
  'Policy attestations',
  'Medical directives',
  'Orientation',
  'CME',
  'Renewals',
  'Reappointment',
];

const quickQs = ['credentialing-vs-privileging', 'caqh', 'implementation', 'cost']
  .map((id) => faqs.find((f) => f.id === id))
  .filter((f): f is NonNullable<typeof f> => !!f);

export function HomePage() {
  return (
    <>
      {/* Hero ------------------------------------------------------------------ */}
      <section className="hx" aria-labelledby="hx-title">
        <div className="hx__bg" aria-hidden="true">
          <i className="hx__aura" />
          <i className="hx__dots" />
        </div>
        <div className="container hx__grid">
          <div className="hx__copy">
            <p className="kicker" data-enter style={d(0)}>
              Medical staff operations platform
            </p>
            <h1 id="hx-title" className="hx__title">
              <span className="line">
                <span data-enter style={d(1)}>
                  Bring your medical
                </span>
              </span>
              <span className="line">
                <span data-enter style={d(2)}>
                  staff operations
                </span>
              </span>
              <span className="line">
                <span data-enter style={d(3)}>
                  into the <em className="grad-text">AI age.</em>
                </span>
              </span>
            </h1>
            <p className="hx__lead" data-enter style={d(5)}>
              Credentialing management with automated onboarding. One AI-native platform, nine connected modules.
            </p>
            <div className="hx__actions" data-enter style={d(6)}>
              <Link to="/request-demo" className="btn btn--primary btn--lg">
                <span>Request a demo</span>
                <Icon name="arrowRight" size={18} />
              </Link>
              <a
                href="#platform"
                className="text-link hx__explore"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('platform')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                See the platform <Icon name="chevronDown" size={16} />
              </a>
            </div>
          </div>
          <div className="hx__visual" data-enter style={d(4)}>
            <SuiteNetwork />
          </div>
        </div>

        <div className="marquee" aria-hidden="true" data-enter style={d(7)}>
          <div className="marquee__track">
            {[0, 1].map((k) => (
              <span key={k} className="marquee__set">
                {marquee.map((w) => (
                  <span key={w + k} className="marquee__item">
                    <i />
                    {w}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Statement ------------------------------------------------------------- */}
      <section className="section stm" aria-label="Why HapiCare">
        <div className="container container--mid">
          <div className="stakes" data-reveal>
            <p className="stakes__item">
              <span className="stakes__ico">
                <Icon name="chart" size={18} />
              </span>
              Credentialing delays impact revenue.
            </p>
            <p className="stakes__item">
              <span className="stakes__ico">
                <Icon name="shield" size={18} />
              </span>
              Privilege approvals impact patient safety and quality.
            </p>
          </div>
          <ScrollWords
            text="Most delays are not in the effort. They are in the hand-offs between people involved in the lifecycle of review and approvals. HapiCare keeps every step, owner and record in one place, current and updated."
            accent={['hand-offs', 'current', 'updated']}
          />
        </div>
      </section>

      {/* Platform story (pinned, scroll-driven) ------------------------------------ */}
      <PlatformStory />

      {/* Lifecycle ----------------------------------------------------------------- */}
      <section className="section lcs" aria-labelledby="lc-title">
        <div className="container">
          <div className="sh" data-reveal>
            <p className="kicker">The lifecycle</p>
            <h2 id="lc-title">From initial application to reappointments, aimed at saving time.</h2>
            <p className="lead">All provider types, including locums.</p>
          </div>
          <LifecycleLine />
          <p className="lcs__note" data-reveal>
            <Icon name="info" size={15} />
            Credentialing and privileging decisions stay with your medical staff leaders. Payer enrollment is a separate
            process. <Link to="/resources/credentialing-vs-payer-enrollment">Why</Link>
          </p>
        </div>
      </section>

      {/* Audiences ------------------------------------------------------------------ */}
      <section className="section aud" aria-labelledby="aud-title">
        <div className="container">
          <div className="sh" data-reveal>
            <p className="kicker">Who it’s for</p>
            <h2 id="aud-title">Built for the people who keep the medical staff office running.</h2>
          </div>
          <AudienceTabs />
        </div>
      </section>

      {/* Evaluate --------------------------------------------------------------------- */}
      <section className="section section--tint ev" aria-labelledby="ev-title">
        <div className="container ev__grid">
          <div className="sh" data-reveal>
            <p className="kicker">Evaluating software?</p>
            <h2 id="ev-title">Straight answers, before the demo.</h2>
            <ul className="ev__links">
              {SHOW_COMPARE && (
                <li>
                  <Link to="/compare">
                    <Icon name="layers" size={18} /> Fair vendor comparisons
                  </Link>
                </li>
              )}
              <li>
                <Link to="/resources">
                  <Icon name="book" size={18} /> Guides for medical staff offices
                </Link>
              </li>
              <li>
                <Link to="/integrations">
                  <Icon name="plug" size={18} /> How integrations work
                </Link>
              </li>
            </ul>
          </div>
          <ul className="ev__qs" aria-label="Common questions">
            {quickQs.map((f) => (
              <li key={f.id} data-reveal>
                <Link to={`/resources/faqs?q=${f.id}`}>
                  <span>{f.q}</span>
                  <Icon name="arrowRight" size={18} />
                </Link>
              </li>
            ))}
            <li data-reveal>
              <Link to="/resources/faqs" className="ev__all">
                <span>All {faqs.length} questions</span>
                <Icon name="arrowRight" size={18} />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
