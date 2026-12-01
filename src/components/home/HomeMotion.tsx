/** Scroll-driven pieces used on the homepage. */
import { useState } from 'react';
import { Link } from '../../lib/router';
import { useScrollProgress } from '../../lib/motion';
import { Icon, type IconName } from '../ui/Icon';
import { Mark } from '../layout/Logo';

/* Statement: words light up as the reader scrolls --------------------------------- */
export function ScrollWords({ text, accent }: { text: string; accent?: string[] }) {
  const words = text.split(' ');
  const [lit, setLit] = useState(words.length);
  const ref = useScrollProgress<HTMLParagraphElement>((p) => {
    const t = Math.min(1, Math.max(0, (p - 0.12) / 0.5));
    setLit(Math.round(t * words.length));
  });
  return (
    <p className="statement" ref={ref} aria-label={text}>
      {words.map((w, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`statement__w${i < lit ? ' is-lit' : ''}${accent?.includes(w.replace(/[.,]/g, '')) ? ' is-accent' : ''}`}
        >
          {w}{' '}
        </span>
      ))}
    </p>
  );
}

/* Lifecycle line: draws itself as you scroll ----------------------------------------- */
const steps: { icon: IconName; t: string; d: string; mod: string[] }[] = [
  { icon: 'inbox', t: 'Apply', d: 'Application and documents', mod: ['CAPSmart'] },
  { icon: 'shield', t: 'Verify', d: 'Status against every credential', mod: ['CAPSmart', 'IntegrityShield'] },
  { icon: 'users', t: 'Approve', d: 'Department, committee, board', mod: ['CAPSmart'] },
  { icon: 'clipboard', t: 'Prepare', d: 'Policies, directives, orientation', mod: ['P&P Manager', 'MD Manager', 'EduSmart'] },
  { icon: 'calendar', t: 'Maintain', d: 'Renewals, CME, reappointment', mod: ['MD Manager', 'EduSmart'] },
];

export function LifecycleLine() {
  const [p, setP] = useState(1);
  const ref = useScrollProgress<HTMLDivElement>((v) => setP(Math.min(1, Math.max(0, (v - 0.2) / 0.45))));
  return (
    <div className="lc" ref={ref} style={{ ['--lc' as string]: p }}>
      <div className="lc__track" aria-hidden="true">
        <span />
      </div>
      <ol className="lc__steps">
        {steps.map((s, i) => (
          <li key={s.t} className={p >= i / (steps.length - 1) - 0.02 ? 'is-on' : undefined}>
            <span className="lc__node">
              <Icon name={s.icon} size={20} />
            </span>
            <strong>{s.t}</strong>
            <span className="lc__d">{s.d}</span>
            <span className="lc__mod">
              {s.mod.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* Final call to action with a living logo mark ----------------------------------------- */
export function FinalCta() {
  return (
    <section className="fc" aria-labelledby="fc-title">
      <div className="container">
        <div className="fc__panel" data-reveal>
          <div className="fc__mark" aria-hidden="true">
            <Mark size={220} className="mark--breathe" />
          </div>
          <div className="fc__copy">
            <h2 id="fc-title">See it with your own workflow.</h2>
            <p>A focused walkthrough of the modules that matter to your medical staff office.</p>
            <div className="fc__actions">
              <Link to="/request-demo" className="btn btn--light">
                <span>Request a demo</span>
                <Icon name="arrowRight" size={18} />
              </Link>
              <Link to="/resources/faqs" className="fc__link">
                Read the FAQs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
