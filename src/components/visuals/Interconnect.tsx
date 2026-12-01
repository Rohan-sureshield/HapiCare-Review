/**
 * Integrations explorer: HapiCare at the centre, six connections around it with data
 * moving both ways. Auto-tours the connections until the visitor picks one.
 */
import { useState, type CSSProperties } from 'react';
import { connections } from '../../data/integrations';
import { useLiveTick } from '../../lib/motion';
import { Icon } from '../ui/Icon';
import { Mark } from '../layout/Logo';

const R = 37; // % radius
const pos = (i: number, n: number) => {
  const t = ((-90 + (360 / n) * i) * Math.PI) / 180;
  return { x: 50 + R * Math.cos(t), y: 50 + R * Math.sin(t) };
};

export function Interconnect() {
  const [ref, tick] = useLiveTick<HTMLDivElement>(4200);
  const [picked, setPicked] = useState<number | null>(null);
  const active = picked ?? tick % connections.length;
  const c = connections[active];
  const n = connections.length;

  return (
    <div className="ic" ref={ref}>
      <div className="ic__map">
        <svg className="ic__lines" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r={R} className="ic__orbit" />
          {connections.map((x, i) => {
            const p = pos(i, n);
            return (
              <g key={x.id} className={i === active ? 'is-on' : undefined}>
                <line x1="50" y1="50" x2={p.x} y2={p.y} className="ic__line" />
                <circle r="1.1" className="ic__dot ic__dot--out">
                  <animateMotion dur="2.4s" repeatCount="indefinite" begin={`${i * 0.37}s`} path={`M50 50 L${p.x} ${p.y}`} />
                </circle>
                <circle r="1.1" className="ic__dot ic__dot--in">
                  <animateMotion dur="2.4s" repeatCount="indefinite" begin={`${i * 0.37 + 1.2}s`} path={`M${p.x} ${p.y} L50 50`} />
                </circle>
              </g>
            );
          })}
        </svg>
        <span className="ic__hub" aria-hidden="true">
          <Mark size={46} />
          <b>HapiCare</b>
        </span>
        {connections.map((x, i) => {
          const p = pos(i, n);
          return (
            <button
              key={x.id}
              type="button"
              className={`ic__sat${i === active ? ' is-on' : ''}`}
              style={{ left: `${p.x}%`, top: `${p.y}%`, ['--i' as string]: i } as CSSProperties}
              aria-pressed={i === active}
              onClick={() => setPicked(i)}
            >
              <span className="ic__sat-ico">
                <Icon name={x.icon} size={22} />
              </span>
              <span className="ic__sat-name">{x.name}</span>
            </button>
          );
        })}
      </div>

      <div className="ic__panel" aria-live="polite">
        <p className="ic__kind">{c.kind}</p>
        <h3 className="ic__name">
          <span className="ic__name-ico">
            <Icon name={c.icon} size={20} />
          </span>
          HapiCare + {c.name}
        </h3>
        <p className="ic__blurb">{c.blurb}</p>
        <ul key={c.id} className="ic__flows">
          {c.flows.map((f, i) => (
            <li key={f.what} style={{ ['--i' as string]: i } as CSSProperties}>
              <span className="ic__route">
                <span>{f.from}</span>
                <span className="ic__arrow" aria-label="to">
                  <i />
                </span>
                <span>{f.to}</span>
              </span>
              <span className="ic__what">{f.what}</span>
            </li>
          ))}
        </ul>
        <p className="ic__note">Specific data flows are confirmed for your environment during implementation.</p>
      </div>
    </div>
  );
}
