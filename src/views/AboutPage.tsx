import { Link } from '../lib/router';
import { Icon } from '../components/ui/Icon';
import { CtaPanel, PageHero, SectionHeading } from '../components/ui/primitives';
import { ModuleMatrix } from '../components/visuals/ModuleMatrix';

/**
 * About page — intentionally limited to information HapiCare publishes today.
 * Add approved content (history, leadership, locations) to `approvedFacts` / `leadership` when
 * available; empty sections are not rendered. Do not invent any of it.
 */
const approvedFacts: { label: string; value: string }[] = [];
const leadership: { name: string; role: string }[] = [];

const principles = [
  {
    t: 'Organize the work, respect the decision',
    d: 'Credentialing, privileging and directive decisions belong to your medical staff leaders. Software should make the work around them clearer.',
  },
  {
    t: 'Connected over collected',
    d: 'Fewer disconnected tools means fewer records to reconcile — and fewer surprises before an audit.',
  },
  {
    t: 'Plain about scope',
    d: 'We say what HapiCare does today and what to confirm, so evaluations start from facts.',
  },
];

export function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        kicker="About HapiCare"
        title="Software for the teams behind the medical staff."
        intro="HapiCare builds a medical staff operations platform for hospitals, medical staff offices and healthcare networks — connecting credentialing and privileging workflows, policy governance, clinical education and CME, and medical directive attestations."
      >
        <ModuleMatrix />
      </PageHero>

      <section className="section section--tint" aria-labelledby="ab-why">
        <div className="container split split--top">
          <SectionHeading id="ab-why" kicker="Why HapiCare exists" title="Less administrative effort, so healthcare teams can focus on care." />
          <div className="prose">
            <p>
              Medical staff offices sit at the centre of how providers join and remain part of a hospital. Much of their day
              goes to chasing documents, tracking reviews and reconciling records spread across separate systems.
            </p>
            <p>
              HapiCare brings that work into one platform, so the people who coordinate the medical staff spend less time
              on hand-offs and more time on the judgement calls that need them.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ab-pr">
        <div className="container">
          <SectionHeading id="ab-pr" kicker="How we work" title="Principles behind the product" />
          <ul className="grid grid--3 trust">
            {principles.map((p) => (
              <li key={p.t}>
                <Icon name="check" size={22} />
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {approvedFacts.length > 0 && (
        <section className="section section--tint" aria-labelledby="ab-facts">
          <div className="container">
            <SectionHeading id="ab-facts" title="At a glance" />
            <dl className="facts">
              {approvedFacts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {leadership.length > 0 && (
        <section className="section" aria-labelledby="ab-team">
          <div className="container">
            <SectionHeading id="ab-team" title="Leadership" />
            <ul className="grid grid--3">
              {leadership.map((p) => (
                <li key={p.name}>
                  <strong>{p.name}</strong>
                  <p>{p.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section section--tint" aria-labelledby="ab-next">
        <div className="container grid grid--3">
          <h2 id="ab-next" className="visually-hidden">
            Explore
          </h2>
          <Link to="/platform" className="conn-card">
            <span className="conn-card__icon">
              <Icon name="layers" size={20} />
            </span>
            <strong>The platform</strong>
            <span>Nine connected modules around one provider file.</span>
          </Link>
          <Link to="/resources" className="conn-card">
            <span className="conn-card__icon">
              <Icon name="book" size={20} />
            </span>
            <strong>Insights</strong>
            <span>Guides on credentialing, privileging and more.</span>
          </Link>
          <Link to="/integrations" className="conn-card">
            <span className="conn-card__icon">
              <Icon name="plug" size={20} />
            </span>
            <strong>Integrations</strong>
            <span>How the modules connect with your systems.</span>
          </Link>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
