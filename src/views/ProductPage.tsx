import { Link, useParams } from '../lib/router';
import { Icon } from '../components/ui/Icon';
import { Accordion, ButtonLink, CheckList, InlineCta, PageHero, SectionHeading } from '../components/ui/primitives';
import { FeatureSpotlight, ScenarioPlayer } from '../components/ui/Players';
import { moduleVisuals } from '../components/visuals/ModuleVisuals';
import { ProblemVisual } from '../components/visuals/PageVisuals';
import { moduleBySlug } from '../data/modules';
import { NotFoundPage } from './NotFoundPage';

export function ProductPage() {
  const { slug } = useParams();
  const m = moduleBySlug(slug);
  if (!m) return <NotFoundPage />;
  const V = moduleVisuals[m.slug];

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Platform', to: '/platform' }, { label: m.name }]}
        kicker={`${m.name} · ${m.tagline}`}
        title={m.hero.title}
        intro={m.hero.intro}
        actions={
          <ButtonLink to="/request-demo" icon="arrowRight">
            Request a demo
          </ButtonLink>
        }
      >
        <V />
      </PageHero>

      <section className="section section--tint" aria-labelledby="pp-problem">
        <div className="container split">
          <div>
            <SectionHeading id="pp-problem" kicker="The problem" title={m.problem.title} />
            <p className="lead">{m.problem.body[0]}</p>
          </div>
          <ProblemVisual slug={m.slug} />
        </div>
      </section>

      <section className="section" aria-labelledby="pp-caps">
        <div className="container">
          <SectionHeading id="pp-caps" kicker="What it does" title={`${m.name}, feature by feature`} />
          <FeatureSpotlight items={m.capabilities} visual={<V />} icon={m.icon} />
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="pp-scn">
        <div className="container">
          <SectionHeading
            id="pp-scn"
            kicker="In practice"
            title={m.scenario.title}
            intro="A fictional, simplified example. Your workflow is configured to your bylaws and policies."
          />
          <ScenarioPlayer steps={m.scenario.steps} />
          <div className="pp-who">
            <h3 className="sub-h">Who it helps</h3>
            <CheckList items={m.whoItHelps} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pp-conn">
        <div className="container">
          <SectionHeading id="pp-conn" kicker="Connected modules" title={`How ${m.name} works with the rest of HapiCare`} />
          <ul className="grid grid--3">
            {m.connections.map((c) => {
              const target = moduleBySlug(c.slug)!;
              return (
                <li key={c.slug}>
                  <Link to={`/platform/${c.slug}`} className="conn-card">
                    <span className="conn-card__icon">
                      <Icon name={target.icon} size={20} />
                    </span>
                    <strong>{target.name}</strong>
                    <span>{c.text}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="pp-faq">
        <div className="container split split--top">
          <div>
            <SectionHeading id="pp-faq" kicker="FAQs" title={`Questions about ${m.name}`} />
            <Link to="/resources/faqs" className="text-link">
              All FAQs <Icon name="arrowRight" size={16} />
            </Link>
          </div>
          <Accordion items={m.faqs.map((f, i) => ({ id: `${m.slug}-${i}`, q: f.q, a: <p>{f.a}</p> }))} />
        </div>
      </section>

      <div className="container section--tight">
        <InlineCta text={`See ${m.name} with your own workflow in a short, focused demo.`} />
      </div>
    </>
  );
}
