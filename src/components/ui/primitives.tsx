import { useEffect, useId, useState, type ReactNode } from 'react';
import { Link } from '../../lib/router';
import { Icon, type IconName } from './Icon';

/* Buttons ------------------------------------------------------------------ */

type Variant = 'primary' | 'secondary' | 'text';

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  icon,
  className = '',
}: {
  to: string;
  children: ReactNode;
  variant?: Variant;
  icon?: IconName;
  className?: string;
}) {
  return (
    <Link to={to} className={`btn btn--${variant} ${className}`}>
      <span>{children}</span>
      {icon && <Icon name={icon} size={18} />}
    </Link>
  );
}

/* Section heading ---------------------------------------------------------- */

export function SectionHeading({
  kicker,
  title,
  intro,
  align = 'left',
  as: Tag = 'h2',
  id,
}: {
  kicker?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  id?: string;
}) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      {kicker && <p className="kicker">{kicker}</p>}
      <Tag id={id}>{title}</Tag>
      {intro && <p className="lead">{intro}</p>}
    </div>
  );
}

/* Status badge (sample UI only) -------------------------------------------- */

export type Status = 'done' | 'active' | 'attention' | 'waiting';

const statusIcon: Record<Status, IconName> = {
  done: 'check',
  active: 'clock',
  attention: 'alert',
  waiting: 'clock',
};

export function StatusBadge({ status, children }: { status: Status; children: ReactNode }) {
  return (
    <span className={`status status--${status}`}>
      <Icon name={statusIcon[status]} size={13} />
      {children}
    </span>
  );
}

/** Marks a product visual as an illustration so nobody mistakes it for a live screenshot. */
export function SampleTag({ children = 'Illustrative interface · sample data' }: { children?: ReactNode }) {
  return <span className="sample-tag">{children}</span>;
}

/* Breadcrumbs -------------------------------------------------------------- */

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        {items.map((it, i) => (
          <li key={it.label}>
            {it.to && i < items.length - 1 ? (
              <Link to={it.to}>{it.label}</Link>
            ) : (
              <span aria-current="page">{it.label}</span>
            )}
            {i < items.length - 1 && <Icon name="chevronRight" size={14} />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* Accordion ---------------------------------------------------------------- */

export interface AccordionItem {
  id: string;
  q: string;
  a: ReactNode;
}

export function Accordion({
  items,
  defaultOpen,
  headingLevel = 'h3',
}: {
  items: AccordionItem[];
  defaultOpen?: string | null;
  headingLevel?: 'h2' | 'h3';
}) {
  // Start closed so server and client markup match; open a deep-linked item after mount.
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    if (defaultOpen) setOpen((prev) => new Set(prev).add(defaultOpen));
  }, [defaultOpen]);
  const uid = useId();
  const H = headingLevel;
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="accordion">
      {items.map((it) => {
        const isOpen = open.has(it.id);
        const btnId = `${uid}-${it.id}-btn`;
        const panelId = `${uid}-${it.id}-panel`;
        return (
          <div className={`accordion__item${isOpen ? ' is-open' : ''}`} key={it.id} id={`q-${it.id}`}>
            <H className="accordion__heading">
              <button
                type="button"
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(it.id)}
              >
                <span>{it.q}</span>
                <Icon name="chevronDown" size={20} className="accordion__chev" />
              </button>
            </H>
            <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen} className="accordion__panel">
              <div className="accordion__body">{it.a}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* Final CTA panel ---------------------------------------------------------- */

export function CtaPanel({
  title = 'See how HapiCare would fit your medical staff office.',
  body = 'Walk through your current onboarding, policy and education workflows with our team, and see where a connected platform could take work off your desk.',
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="section section--tight" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-panel">
          <div className="cta-panel__copy">
            <h2 id="cta-title">{title}</h2>
            <p>{body}</p>
          </div>
          <div className="cta-panel__actions">
            <ButtonLink to="/request-demo" icon="arrowRight">
              Request a demo
            </ButtonLink>
            <Link to="/resources/faqs" className="cta-panel__link">
              Read the FAQs first
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Small discreet inline CTA used on detail pages ---------------------------- */

export function InlineCta({ text }: { text: string }) {
  return (
    <aside className="inline-cta">
      <p>{text}</p>
      <ButtonLink to="/request-demo" variant="secondary" icon="arrowRight">
        Request a demo
      </ButtonLink>
    </aside>
  );
}

/* Page hero for inner pages ------------------------------------------------ */

export function PageHero({
  crumbs,
  kicker,
  title,
  intro,
  actions,
  children,
}: {
  crumbs?: { label: string; to?: string }[];
  kicker?: string;
  title: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="page-hero">
      <div className="container">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className={children ? 'split split--top page-hero__split' : 'page-hero__solo'}>
          <div className="page-hero__copy">
            {kicker && <p className="kicker">{kicker}</p>}
            <h1>{title}</h1>
            {intro && <p className="lead">{intro}</p>}
            {actions && <div className="page-hero__actions">{actions}</div>}
          </div>
          {children && <div className="page-hero__visual">{children}</div>}
        </div>
      </div>
    </header>
  );
}

export function CheckList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="checklist">
      {items.map((it, i) => (
        <li key={i}>
          <Icon name="check" size={18} />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
