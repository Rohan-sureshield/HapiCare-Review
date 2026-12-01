import { Fragment, type ReactNode } from 'react';
import { Link, useParams } from '../lib/router';
import { Icon } from '../components/ui/Icon';
import { Breadcrumbs, InlineCta } from '../components/ui/primitives';
import { articleBySlug, type Block } from '../data/articles';
import { ArticleCard } from './ResourcesPage';
import { NotFoundPage } from './NotFoundPage';

/** Renders [label](/path) markdown-style links inside plain strings. */
function rich(text: string): ReactNode {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} to={m[2]}>
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.map((p, i) => <Fragment key={i}>{p}</Fragment>);
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case 'p':
      return <p>{rich(b.text)}</p>;
    case 'h2':
      return <h2>{b.text}</h2>;
    case 'h3':
      return <h3>{b.text}</h3>;
    case 'ul':
      return (
        <ul>
          {b.items.map((it) => (
            <li key={it}>{rich(it)}</li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol>
          {b.items.map((it) => (
            <li key={it}>{rich(it)}</li>
          ))}
        </ol>
      );
    case 'callout':
      return (
        <aside className="callout">
          <Icon name="info" size={18} />
          <div>
            <strong>{b.title}</strong>
            <p>{rich(b.text)}</p>
          </div>
        </aside>
      );
    case 'compare':
      return (
        <div className="compare-block">
          {[b.left, b.right].map((col) => (
            <div key={col.title}>
              <strong>{col.title}</strong>
              <ul>
                {col.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
  }
}

export function ArticlePage() {
  const { slug } = useParams();
  const a = articleBySlug(slug);
  if (!a) return <NotFoundPage />;
  const title = a.title.charAt(0).toUpperCase() + a.title.slice(1);

  return (
    <article>
      <header className="page-hero page-hero--article">
        <div className="container container--narrow">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Resources', to: '/resources' }, { label: a.category }]} />
          <p className="kicker">{a.category}</p>
          <h1>{title}</h1>
          <p className="lead">{a.summary}</p>
          <p className="article-meta">
            {a.readMinutes} min read
            {a.author && <> · {a.author}</>}
            {a.published && <> · {a.published}</>}
          </p>
        </div>
      </header>

      <div className="container container--narrow">
        <aside className="takeaways" aria-labelledby="takeaways-h">
          <h2 id="takeaways-h">Key takeaways</h2>
          <ul>
            {a.keyTakeaways.map((k) => (
              <li key={k}>
                <Icon name="check" size={16} />
                <span>{k}</span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="prose article-body">
          {a.body.map((b, i) => (
            <BlockView key={i} b={b} />
          ))}
        </div>

        <InlineCta text="See how HapiCare organizes these workflows for medical staff offices." />
      </div>

      <section className="section section--tight" aria-labelledby="related-h">
        <div className="container">
          <h2 id="related-h" className="h-small">
            Keep reading
          </h2>
          <ul className="article-grid">
            {a.related.map((r) => {
              const ra = articleBySlug(r);
              return ra ? (
                <li key={r}>
                  <ArticleCard a={ra} />
                </li>
              ) : null;
            })}
          </ul>
        </div>
      </section>
    </article>
  );
}
