import { useRef, useState, type FormEvent } from 'react';
import { Link } from '../lib/router';
import { Icon } from '../components/ui/Icon';
import { Breadcrumbs, CheckList } from '../components/ui/primitives';
import { DEMO_REQUEST_ENDPOINT, LEGAL_LINKS } from '../config/site';

type Fields = { name: string; email: string; organization: string; role: string; interest: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const roles = [
  'Medical staff services / medical staff office',
  'Credentialing or privileging specialist',
  'Medical affairs / CMO',
  'Hospital or health-system executive',
  'Compliance or risk',
  'IT, security or integration',
  'Other',
];
const interests = [
  'The whole platform',
  'CAPSmart — onboarding & credentialing workflow',
  'P&P Manager — policies & attestations',
  'EduSmart — learning & CME',
  'MDManager — medical directives',
  'Integrations',
];

const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|aol|icloud|proton(mail)?)\./i;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = 'Enter your name.';
  if (!f.email.trim()) e.email = 'Enter your work email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Enter a valid email address, like name@hospital.org.';
  else if (FREE_MAIL.test(f.email)) e.email = 'Please use your work email address.';
  if (!f.organization.trim()) e.organization = 'Enter your organization.';
  if (!f.role) e.role = 'Select your role.';
  if (!f.interest) e.interest = 'Select what you would like to see.';
  return e;
}

type State = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'not-connected' } | { kind: 'error' };

export function RequestDemoPage() {
  const [f, setF] = useState<Fields>({ name: '', email: '', organization: '', role: '', interest: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>({ kind: 'idle' });
  const summaryRef = useRef<HTMLDivElement>(null);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    if (!DEMO_REQUEST_ENDPOINT) {
      // No backend yet — be honest rather than pretending the request was sent.
      setState({ kind: 'not-connected' });
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setState({ kind: 'sending' });
    try {
      const res = await fetch(DEMO_REQUEST_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(f),
      });
      setState({ kind: res.ok ? 'sent' : 'error' });
    } catch {
      setState({ kind: 'error' });
    }
    requestAnimationFrame(() => summaryRef.current?.focus());
  }

  const field = (k: keyof Fields) => ({
    id: `f-${k}`,
    value: f[k],
    onChange: set(k),
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `f-${k}-err` : undefined,
  });
  const Err = ({ k }: { k: keyof Fields }) =>
    errors[k] ? (
      <p className="field__err" id={`f-${k}-err`}>
        <Icon name="alert" size={14} /> {errors[k]}
      </p>
    ) : null;

  return (
    <section className="demo">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Request a demo' }]} />
        <div className="demo__grid">
          <div className="demo__intro">
            <p className="kicker">Request a demo</p>
            <h1>See HapiCare with your own workflows.</h1>
            <p className="lead">
              Tell us a little about your organization and what you want to see. We will tailor the session to your medical
              staff office.
            </p>
            <h2 className="sub-h">What to expect</h2>
            <CheckList
              items={[
                'A conversation about your current onboarding, policy and education workflows',
                'A walkthrough of the modules that matter to you',
                'Straight answers on scope, integrations and implementation',
                'Subscription pricing based on the number of providers you actively manage each month',
              ]}
            />
            <p className="muted demo__faq">
              Have a quick question first? <Link to="/resources/faqs">Browse the FAQs</Link>.
            </p>
          </div>

          <div className="demo__card">
            {state.kind === 'sent' ? (
              <div className="form-state form-state--ok" tabIndex={-1} ref={summaryRef}>
                <Icon name="check" size={22} />
                <div>
                  <h2>Thanks — your request was sent.</h2>
                  <p>The HapiCare team will be in touch at {f.email}.</p>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} aria-describedby="form-note">
                {state.kind === 'not-connected' && (
                  <div className="form-state form-state--warn" tabIndex={-1} ref={summaryRef} role="status">
                    <Icon name="info" size={20} />
                    <div>
                      <strong>Your details look good, but this form isn’t connected yet.</strong>
                      <p>
                        Nothing has been sent. This site is a preview; the demo request form will be connected to the
                        HapiCare team before launch.
                      </p>
                    </div>
                  </div>
                )}
                {state.kind === 'error' && (
                  <div className="form-state form-state--warn" tabIndex={-1} ref={summaryRef} role="alert">
                    <Icon name="alert" size={20} />
                    <div>
                      <strong>Something went wrong and your request was not sent.</strong>
                      <p>Please try again in a moment.</p>
                    </div>
                  </div>
                )}

                <div className="field-row">
                  <div className="field">
                    <label htmlFor="f-name">Full name</label>
                    <input type="text" autoComplete="name" required {...field('name')} />
                    <Err k="name" />
                  </div>
                  <div className="field">
                    <label htmlFor="f-email">Work email</label>
                    <input type="email" autoComplete="email" required {...field('email')} />
                    <Err k="email" />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="f-organization">Organization</label>
                  <input type="text" autoComplete="organization" required {...field('organization')} />
                  <Err k="organization" />
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="f-role">Your role</label>
                    <select required {...field('role')}>
                      <option value="">Select…</option>
                      {roles.map((r) => (
                        <option key={r}>{r}</option>
                      ))}
                    </select>
                    <Err k="role" />
                  </div>
                  <div className="field">
                    <label htmlFor="f-interest">Most interested in</label>
                    <select required {...field('interest')}>
                      <option value="">Select…</option>
                      {interests.map((r) => (
                        <option key={r}>{r}</option>
                      ))}
                    </select>
                    <Err k="interest" />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="f-message">
                    Anything we should know? <span className="field__opt">(optional)</span>
                  </label>
                  <textarea rows={4} {...field('message')} />
                </div>
                <button type="submit" className="btn btn--primary btn--block" disabled={state.kind === 'sending'}>
                  <span>{state.kind === 'sending' ? 'Sending…' : 'Request a demo'}</span>
                  <Icon name="arrowRight" size={18} />
                </button>
                <p id="form-note" className="form-note">
                  We use these details to respond to your request. See our{' '}
                  <Link to={LEGAL_LINKS.privacy}>Privacy Policy</Link>.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
