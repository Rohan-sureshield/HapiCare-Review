import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParam } from '../lib/router';
import { Icon } from '../components/ui/Icon';
import { Accordion, CtaPanel, PageHero } from '../components/ui/primitives';
import { faqCategories, faqs, type FaqCategory } from '../data/faqs';

export function FAQPage() {
  const deepLink = useSearchParam('q');
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<FaqCategory | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter(
      (f) => (cat === 'all' || f.category === cat) && (!q || `${f.q} ${f.a}`.toLowerCase().includes(q)),
    );
  }, [query, cat]);

  useEffect(() => {
    if (!deepLink) return;
    document.getElementById(`q-${deepLink}`)?.scrollIntoView({ block: 'center' });
  }, [deepLink]);

  const grouped = faqCategories
    .map((c) => ({ ...c, items: filtered.filter((f) => f.category === c.id) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Resources', to: '/resources' }, { label: 'FAQs' }]}
        kicker="Knowledge centre"
        title="Frequently asked questions"
        intro="Answers about HapiCare, its modules and scope, and the credentialing terms that come up during an evaluation. Where something needs to be confirmed for your organization, we say so."
      />

      <section className="section section--tight" aria-label="FAQ search and filters">
        <div className="container faq-layout">
          <div className="faq-tools">
            <label htmlFor="faq-search" className="faq-search">
              <Icon name="search" size={18} />
              <span className="visually-hidden">Search FAQs</span>
              <input
                id="faq-search"
                type="search"
                placeholder="Search questions, e.g. CAQH, privileging, CME"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
              />
            </label>
            <div className="faq-cats" role="group" aria-label="Filter by category">
              <button type="button" className="chip-btn" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>
                All
              </button>
              {faqCategories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="chip-btn"
                  aria-pressed={cat === c.id}
                  onClick={() => setCat(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <p className="faq-count" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? 'question' : 'questions'}
            </p>
          </div>

          <div className="faq-groups">
            {grouped.length === 0 && (
              <div className="empty">
                <p>No questions match “{query}”.</p>
                <p>
                  Try a different term, or <Link to="/request-demo">ask the HapiCare team</Link>.
                </p>
              </div>
            )}
            {grouped.map((g) => (
              <section key={g.id} aria-labelledby={`cat-${g.id}`} className="faq-group">
                <h2 id={`cat-${g.id}`} className="h-small">
                  {g.label}
                </h2>
                <Accordion
                  defaultOpen={g.items.some((f) => f.id === deepLink) ? deepLink : null}
                  items={g.items.map((f) => ({
                    id: f.id,
                    q: f.q,
                    a: (
                      <>
                        <p>{f.a}</p>
                        {f.links && (
                          <p className="faq-links">
                            {f.links.map((l) => (
                              <Link key={l.to} to={l.to} className="text-link">
                                {l.label} <Icon name="arrowRight" size={14} />
                              </Link>
                            ))}
                          </p>
                        )}
                      </>
                    ),
                  }))}
                />
              </section>
            ))}
          </div>
        </div>
      </section>

      <CtaPanel
        title="Didn’t find your question?"
        body="Ask it in a demo request and the HapiCare team will answer it for your organization."
      />
    </>
  );
}
