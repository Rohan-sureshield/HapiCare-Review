/** Homepage "Who it's for": one tab per audience, each with its own live visual. */
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from '../../lib/router';
import { solutions, type Solution } from '../../data/solutions';
import { Icon } from '../ui/Icon';
import { ProviderLifecycleVisual } from '../visuals/ProviderLifecycleVisual';
import { LeadersDashboard, RosterVisual } from '../visuals/SolutionVisuals';

export function AudienceVisual({ kind }: { kind: Solution['visual'] }) {
  if (kind === 'dashboard') return <LeadersDashboard />;
  if (kind === 'roster') return <RosterVisual />;
  return <ProviderLifecycleVisual />;
}

export function AudienceTabs() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = solutions[active];

  const onKey = (e: KeyboardEvent) => {
    const n = solutions.length;
    let next = -1;
    if (e.key === 'ArrowRight') next = (active + 1) % n;
    if (e.key === 'ArrowLeft') next = (active - 1 + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <div className="at">
      <div className="at__tabs" role="tablist" aria-label="Audiences" onKeyDown={onKey}>
        {solutions.map((x, i) => (
          <button
            key={x.slug}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${uid}-t${i}`}
            aria-selected={i === active}
            aria-controls={`${uid}-p`}
            tabIndex={i === active ? 0 : -1}
            className="at__tab"
            onClick={() => setActive(i)}
          >
            <Icon name={x.icon} size={18} />
            {x.name}
          </button>
        ))}
        <span
          className="at__ink"
          aria-hidden="true"
          style={{ transform: `translateX(${active * 100}%)`, width: `${100 / solutions.length}%` }}
        />
      </div>
      <div className="at__panel" role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t${active}`} key={s.slug}>
        <div className="at__copy">
          <p className="at__title">{s.hero.title}</p>
          <ul className="at__points">
            {s.points.map((p) => (
              <li key={p}>
                <span className="at__tick">
                  <Icon name="check" size={13} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <Link to={`/solutions/${s.slug}`} className="text-link">
            For {s.name.toLowerCase()} <Icon name="arrowRight" size={16} />
          </Link>
        </div>
        <div className="at__visual">
          <AudienceVisual kind={s.visual} />
        </div>
      </div>
    </div>
  );
}
