/**
 * Nine-module grid for the Platform and About pages. A highlight travels across the modules
 * (with a connecting pulse) to show they work as one platform. Each tile links to its page.
 */
import type { CSSProperties } from 'react';
import { Link } from '../../lib/router';
import { useLiveTick } from '../../lib/motion';
import { modules } from '../../data/modules';
import { Icon } from '../ui/Icon';
import { Mark } from '../layout/Logo';

export function ModuleMatrix() {
  const [ref, tick] = useLiveTick<HTMLDivElement>(1300);
  const active = tick % modules.length;
  return (
    <div className="mm" ref={ref}>
      <div className="mm__core" aria-hidden="true">
        <Mark size={26} />
        <span>One provider file</span>
      </div>
      <ul className="mm__grid">
        {modules.map((m, i) => (
          <li key={m.slug} style={{ ['--i' as string]: i } as CSSProperties}>
            <Link to={`/platform/${m.slug}`} className={`mm__tile${i === active ? ' is-on' : ''}`}>
              <span className="mm__ico">
                <Icon name={m.icon} size={20} />
              </span>
              <span className="mm__name">{m.name}</span>
              <span className="mm__tag">{m.kicker ?? m.tagline}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
