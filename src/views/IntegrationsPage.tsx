import type { CSSProperties } from 'react';
import { Link } from '../lib/router';
import { Icon, type IconName } from '../components/ui/Icon';
import { CtaPanel, PageHero, SectionHeading } from '../components/ui/primitives';
import { Interconnect } from '../components/visuals/Interconnect';
import { connections } from '../data/integrations';

const kinds: { icon: IconName; title: string; body: string }[] = [
  { icon: 'plug', title: 'Live integration', body: 'Data moves between systems today, with an agreed method and owner.' },
  { icon: 'users', title: 'Partner service', body: 'Another product provides a service, such as screening, that complements HapiCare.' },
  { icon: 'calendar', title: 'Roadmap', body: 'Planned work. Useful to know, but not something to buy on.' },
];

export function IntegrationsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Integrations' }]}
        kicker="Integrations"
        title="Everything connected to the provider file."
        intro="Every HapiCare module and the systems around them, working from one provider record."
      >
        <ul className="ic-chips" aria-label="Connections">
          {connections.map((c, i) => (
            <li key={c.id} style={{ ['--i' as string]: i } as CSSProperties}>
              <Icon name={c.icon} size={18} />
              {c.name}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="section" aria-labelledby="int-map">
        <div className="container">
          <SectionHeading
            id="int-map"
            kicker="Interconnectivity"
            title="See what moves between them."
            intro="Pick a connection, or watch the tour."
          />
          <Interconnect />
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="int-kinds">
        <div className="container">
          <SectionHeading id="int-kinds" kicker="Know what you are buying" title="Integration, partner or roadmap?" />
          <ul className="grid grid--3 outcomes">
            {kinds.map((k) => (
              <li key={k.title}>
                <span className="outcomes__ico">
                  <Icon name={k.icon} size={20} />
                </span>
                <h3>{k.title}</h3>
                <p>{k.body}</p>
              </li>
            ))}
          </ul>
          <p className="footnote">
            CAPSmart also integrates with CAQH, bringing registered provider data into onboarding and supporting payer
            enrollment. <Link to="/resources/faqs?q=caqh">How the CAQH integration works</Link>.
          </p>
        </div>
      </section>

      <CtaPanel
        title="Tell us what you need HapiCare to connect with."
        body="Share your current systems when you request a demo, and we will confirm what is available today."
      />
    </>
  );
}
