import { useState } from 'react';
import { Link } from '../lib/router';
import { Icon } from '../components/ui/Icon';
import { CtaPanel, PageHero } from '../components/ui/primitives';
import { articles, type Article } from '../data/articles';

const cats: (Article['category'] | 'All')[] = ['All', 'Fundamentals', 'Workflow', 'Buying guide', 'Screening'];

export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link to={`/resources/${a.slug}`} className="article-card">
      <span className="article-card__cat">{a.category}</span>
      <h3>{a.title.charAt(0).toUpperCase() + a.title.slice(1)}</h3>
      <p>{a.summary}</p>
      <span className="article-card__meta">
        {a.readMinutes} min read <Icon name="arrowRight" size={16} />
      </span>
    </Link>
  );
}

export function ResourcesPage() {
  const [cat, setCat] = useState<(typeof cats)[number]>('All');
  const list = articles.filter((a) => cat === 'All' || a.category === cat);
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Resources' }]}
        kicker="Insights"
        title="Guides for medical staff operations"
        intro="Plain-language explanations of credentialing, privileging, enrollment, policy attestations and screening — and how to evaluate software for them."
      />
      <section className="section section--tight">
        <div className="container">
          <div className="res-top">
            <div className="faq-cats" role="group" aria-label="Filter articles by category">
              {cats.map((c) => (
                <button key={c} type="button" className="chip-btn" aria-pressed={cat === c} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
            <Link to="/resources/faqs" className="text-link">
              Looking for quick answers? FAQs <Icon name="arrowRight" size={16} />
            </Link>
          </div>
          <ul className="article-grid">
            {list.map((a) => (
              <li key={a.slug}>
                <ArticleCard a={a} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaPanel />
    </>
  );
}
