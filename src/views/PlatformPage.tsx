import type { CSSProperties } from 'react';
import { Link } from '../lib/router';
import { Icon } from '../components/ui/Icon';
import { CtaPanel, PageHero, SectionHeading } from '../components/ui/primitives';
import { ModuleMatrix } from '../components/visuals/ModuleMatrix';
import { LifecycleLine } from '../components/home/HomeMotion';
import { DashMini, LinkMini, VaultMini } from '../components/visuals/PageVisuals';
import { moduleVisuals } from '../components/visuals/ModuleVisuals';
import { modules } from '../data/modules';

export function PlatformPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Platform' }]}
        kicker="The HapiCare platform"
        title="One platform for the work behind a prepared medical staff."
        intro="One AI-native platform, nine connected modules, all working from a shared provider file: credentialing, policies, education, directives, documents, the provider portal, events, integrity monitoring and contracts."
      >
        <ModuleMatrix />
      </PageHero>

      <section className="section section--tint" aria-labelledby="pf-flow">
        <div className="container">
          <SectionHeading
            id="pf-flow"
            kicker="How the modules fit together"
            title="Each stage of the lifecycle has a home."
          />
          <LifecycleLine />
        </div>
      </section>

      <section className="section" aria-labelledby="pf-mods">
        <div className="container">
          <SectionHeading id="pf-mods" kicker="Modules" title="Nine modules, each with one job." />
          <div className="pf-modules">
            {modules.map((m, i) => {
              const V = moduleVisuals[m.slug];
              return (
                <article key={m.slug} className={`pf-module${i % 2 ? ' pf-module--alt' : ''}`} aria-labelledby={`pf-${m.slug}`}>
                  <div className="pf-module__copy">
                    <p className="module-card__tag">{m.tagline}</p>
                    <h3 id={`pf-${m.slug}`}>{m.name}</h3>
                    <p>{m.summary}</p>
                    <ol className="wf" aria-label={`${m.name} workflow`}>
                      {m.workflow
                        .replace(/\.$/, '')
                        .split(' → ')
                        .map((step, k) => (
                          <li key={step} style={{ ['--k' as string]: k } as CSSProperties}>
                            {step}
                          </li>
                        ))}
                    </ol>
                    <Link to={`/platform/${m.slug}`} className="text-link">
                      Explore {m.name} <Icon name="arrowRight" size={16} />
                    </Link>
                  </div>
                  <V />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="pf-common">
        <div className="container">
          <SectionHeading id="pf-common" kicker="Across the platform" title="Shared foundations" />
          <ul className="grid grid--3 found">
            <li>
              <VaultMini />
              <h3>Secure document vault</h3>
              <p>Professional documents and their verification status, in one place.</p>
            </li>
            <li>
              <DashMini />
              <h3>Operational dashboards</h3>
              <p>Applications, attestations and training progress across teams.</p>
            </li>
            <li>
              <LinkMini />
              <h3>Integrations</h3>
              <p>
                HR, TimeSmart, CAQH and every HapiCare module. <Link to="/integrations">See the connections</Link>.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <CtaPanel title="See the nine modules working together." />
    </>
  );
}
