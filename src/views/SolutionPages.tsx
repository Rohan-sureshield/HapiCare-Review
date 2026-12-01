import { Link, useParams } from '../lib/router';
import { Icon, type IconName } from '../components/ui/Icon';
import { Accordion, CtaPanel, PageHero, SectionHeading } from '../components/ui/primitives';
import { ScenarioPlayer } from '../components/ui/Players';
import { AudienceVisual } from '../components/home/AudienceTabs';
import { solutionBySlug, solutions } from '../data/solutions';
import { moduleBySlug } from '../data/modules';
import { faqs } from '../data/faqs';
import { NotFoundPage } from './NotFoundPage';

const painIcons: IconName[] = ['inbox', 'eye', 'clock'];
const outcomeIcons: IconName[] = ['check', 'calendar', 'layers'];

export function SolutionsIndexPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Who it’s for' }]}
        kicker="Who it’s for"
        title="Built for the teams behind the medical staff."
        intro="Medical staff offices, hospital and health-system leaders, and organizations that manage providers across facilities."
      />
      <section className="section section--tight">
        <div className="container sol-list">
          {solutions.map((s, i) => (
            <Link key={s.slug} to={`/solutions/${s.slug}`} className={`sol-row${i % 2 ? ' sol-row--alt' : ''}`}>
              <span className="sol-row__copy">
                <span className="sol-row__kicker">
                  <Icon name={s.icon} size={16} /> {s.name}
                </span>
                <span className="sol-row__title">{s.hero.title}</span>
                <span className="text-link">
                  Read more <Icon name="arrowRight" size={16} />
                </span>
              </span>
              <span className="sol-row__visual" aria-hidden="true">
                <AudienceVisual kind={s.visual} />
              </span>
            </Link>
          ))}
        </div>
        <div className="container">
          <p className="footnote">On this site, “MSO” means medical staff office.</p>
        </div>
      </section>
      <CtaPanel />
    </>
  );
}

export function SolutionPage() {
  const { slug } = useParams();
  const s = solutionBySlug(slug);
  if (!s) return <NotFoundPage />;
  const solFaqs = s.faqIds.map((id) => faqs.find((f) => f.id === id)).filter((f): f is NonNullable<typeof f> => !!f);

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Who it’s for', to: '/solutions' }, { label: s.name }]}
        kicker={s.hero.kicker}
        title={s.hero.title}
        intro={s.hero.intro}
      >
        <AudienceVisual kind={s.visual} />
      </PageHero>

      <section className="section section--tint" aria-labelledby="sol-pain">
        <div className="container">
          <SectionHeading id="sol-pain" kicker="What gets in the way" title="Familiar friction" />
          <ul className="grid grid--3 pains">
            {s.pains.map((p, i) => (
              <li key={p.title}>
                <span className="pains__ico">
                  <Icon name={painIcons[i % painIcons.length]} size={22} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="sol-day">
        <div className="container">
          <SectionHeading id="sol-day" kicker="With HapiCare" title="How the work changes" />
          <ScenarioPlayer steps={s.dayInLife.map((d) => d.text)} labels={s.dayInLife.map((d) => d.time)} />
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="sol-out">
        <div className="container">
          <SectionHeading id="sol-out" kicker="What changes" title="The result" />
          <ul className="grid grid--3 outcomes">
            {s.outcomes.map((o, i) => (
              <li key={o.title}>
                <span className="outcomes__ico">
                  <Icon name={outcomeIcons[i % outcomeIcons.length]} size={20} />
                </span>
                <h3>{o.title}</h3>
                <p>{o.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="sol-mod">
        <div className="container">
          <SectionHeading id="sol-mod" kicker="Relevant modules" title="Where each module helps" />
          <ul className="grid grid--4">
            {s.modules.map((x) => {
              const m = moduleBySlug(x.slug)!;
              return (
                <li key={x.slug}>
                  <Link to={`/platform/${m.slug}`} className="conn-card">
                    <span className="conn-card__icon">
                      <Icon name={m.icon} size={20} />
                    </span>
                    <strong>{m.name}</strong>
                    <span>{x.why}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="sol-faq">
        <div className="container split split--top">
          <SectionHeading id="sol-faq" kicker="FAQs" title="Questions we hear from this team" />
          <Accordion items={solFaqs.map((f) => ({ id: f.id, q: f.q, a: <p>{f.a}</p> }))} />
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
