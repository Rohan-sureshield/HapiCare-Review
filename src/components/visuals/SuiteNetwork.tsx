/**
 * Credentialing Operations Suite: animated network diagram (homepage hero).
 * Recreates the suite diagram supplied by the HapiCare team as a live system:
 * document packets travel from one product, through the suite hub, to another, and the
 * receiving product shows the result. A live activity line narrates each event.
 * All events are illustrative examples.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { prefersReducedMotion } from '../../lib/motion';
import { Mark } from '../layout/Logo';

type NodeId = 'integrity' | 'directives' | 'lms' | 'portal' | 'contracts' | 'vault' | 'policies' | 'events';

const g = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const glyphs: Record<NodeId | 'hub', ReactNode> = {
  integrity: (
    <svg viewBox="0 0 24 24" {...g}>
      <path d="M12 3 5 6v5.5c0 4.4 3 8.2 7 9.5 4-1.3 7-5.1 7-9.5V6z" />
      <path d="m9 12 2 2 4.5-4.5" />
    </svg>
  ),
  directives: (
    <svg viewBox="0 0 24 24" {...g}>
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M15 3v4h4" />
      <text x="8.2" y="15.5" fontSize="5.6" fontWeight="700" stroke="none" fill="currentColor">
        MD
      </text>
    </svg>
  ),
  lms: (
    <svg viewBox="0 0 24 24" {...g}>
      <rect x="4" y="5" width="16" height="11" rx="1.5" />
      <path d="M2.5 19h19" />
      <path d="m8 10 4-2 4 2-4 2z" />
    </svg>
  ),
  portal: null,
  contracts: (
    <svg viewBox="0 0 24 24" {...g}>
      <path d="M5 3h9l4 4v6" />
      <path d="M5 3v18h7" />
      <path d="M8 9h6M8 12.5h4" />
      <path d="m14 19 2.2-2.2a1.6 1.6 0 0 1 2.3 0l1 1M13 21h8" />
    </svg>
  ),
  vault: (
    <svg viewBox="0 0 24 24" {...g}>
      <rect x="4" y="3" width="13" height="18" rx="1.5" />
      <path d="M7 7.5h7M7 11h7M7 14.5h3" />
      <path d="M17 12.5 21 14v2.6c0 2-1.6 3.7-4 4.4-2.4-.7-4-2.4-4-4.4V14z" fill="#fff" />
    </svg>
  ),
  policies: (
    <svg viewBox="0 0 24 24" {...g}>
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M15 3v4h4" />
      <text x="7.6" y="15.5" fontSize="5" fontWeight="700" stroke="none" fill="currentColor">
        P&amp;P
      </text>
    </svg>
  ),
  events: (
    <svg viewBox="0 0 24 24" {...g}>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <path d="M12 12.5v5M9.5 15h5" />
    </svg>
  ),
  hub: (
    <svg viewBox="0 0 24 24" {...g} strokeWidth={1.7}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="10" r="3" />
      <path d="M6.8 18.2c1.2-2.2 3-3.2 5.2-3.2s4 1 5.2 3.2" />
    </svg>
  ),
};

interface NetNode {
  id: NodeId;
  label: string;
  short: string;
  x: number; // % of width
  y: number; // % of height
}

/** Positions follow the supplied diagram, wrapped onto an ellipse around the hub. */
const HUB = { x: 50, y: 48 };
const ring = (deg: number) => {
  const t = (deg * Math.PI) / 180;
  return { x: +(HUB.x + 38 * Math.cos(t)).toFixed(2), y: +(HUB.y + 36 * Math.sin(t)).toFixed(2) };
};
// Evenly spaced, offset so no spoke runs straight up or down through a label.
const nodes: NetNode[] = [
  { id: 'directives', label: 'Medical Directives Management', short: 'Directives', ...ring(-112.5) },
  { id: 'lms', label: 'Integrated Learning Management', short: 'Learning', ...ring(-67.5) },
  { id: 'portal', label: 'Individual Provider Portal', short: 'Provider portal', ...ring(-22.5) },
  { id: 'contracts', label: 'Contract Lifecycle Management', short: 'Contracts', ...ring(22.5) },
  { id: 'vault', label: 'Secure Document Vault', short: 'Document vault', ...ring(67.5) },
  { id: 'policies', label: 'Policies & Procedures Management', short: 'Policies', ...ring(112.5) },
  { id: 'events', label: 'Event & Grand Rounds Management', short: 'Events', ...ring(157.5) },
  { id: 'integrity', label: 'Continuous Credential Integrity Checks', short: 'Integrity checks', ...ring(-157.5) },
];

/** Labels sit beside steep nodes (away from the hub) and below shallow ones, so no label covers a line. */
const labelSide = (nd: NetNode) => {
  const steep = Math.abs(nd.y - HUB.y) > 25;
  if (!steep) return 'below';
  return nd.x < HUB.x ? 'left' : 'right';
};
const byId = Object.fromEntries(nodes.map((n) => [n.id, n])) as Record<NodeId, NetNode>;

interface Flow {
  from: NodeId;
  to: NodeId;
  doc: string;
  status: string;
  /** Colour of the travelling document: default teal, warn = yellow, alert = red. */
  tone?: 'warn' | 'alert';
}
/** Example flows (illustrative). */
const script: Flow[] = [
  { from: 'portal', to: 'vault', doc: 'DEA certificate uploaded', status: 'Stored' },
  { from: 'vault', to: 'integrity', doc: 'State license sent for checks', status: 'Verified' },
  { from: 'vault', to: 'portal', doc: 'ACLS certificate expiring', status: 'Expires in 45 days', tone: 'warn' },
  { from: 'policies', to: 'portal', doc: 'Code of conduct v4 assigned', status: 'Attested' },
  { from: 'integrity', to: 'contracts', doc: 'Potential exclusion match', status: 'Review before renewal', tone: 'alert' },
  { from: 'contracts', to: 'vault', doc: 'Employment agreement filed', status: 'Signed' },
  { from: 'directives', to: 'portal', doc: 'ED sepsis directive assigned', status: 'Attested' },
  { from: 'events', to: 'lms', doc: 'Grand rounds attendance', status: 'CME logged' },
  { from: 'vault', to: 'portal', doc: 'Board certification missing', status: 'Action needed', tone: 'alert' },
  { from: 'lms', to: 'portal', doc: 'Orientation module overdue', status: 'Overdue', tone: 'warn' },
];

const TRAVEL_MS = 2600;
const EVERY_MS = 1500;

interface Live extends Flow {
  key: number;
}

export function SuiteNetwork() {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState<Live[]>([]);
  const [feed, setFeed] = useState<Live[]>([]);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setStill(true);
      return;
    }
    let n = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.1 });
    if (ref.current) io.observe(ref.current);
    const tick = () => {
      if (!visible || document.hidden) return;
      const f = { ...script[n % script.length], key: n };
      n += 1;
      setLive((cur) => [...cur.filter((c) => f.key - c.key < 3), f]);
      window.setTimeout(() => setFeed((cur) => [f, ...cur].slice(0, 3)), TRAVEL_MS - 400);
    };
    tick();
    const id = window.setInterval(tick, EVERY_MS);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, []);

  const activeSpokes = new Set(live.flatMap((l) => [l.from, l.to]));

  return (
    <figure className="sn" ref={ref}>
      <div
        className="sn__panel"
        role="img"
        aria-label="Illustration of the HapiCare Credentialing Operations Suite. A central suite connects eight products: Automated Continuous Credential Integrity Checks, Medical Directives Management, Integrated Learning Management, Individual Provider Portal, Contract Lifecycle Management, Secure Document Vault, Policies and Procedures Management, and Event Management. Example documents move between them through the suite."
      >
        <svg className="sn__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx={HUB.x} cy={HUB.y} rx="38" ry="36" className="sn__orbit" />
          {nodes.map((nd) => (
            <g key={nd.id} className={activeSpokes.has(nd.id) ? 'is-hot' : undefined}>
              <line x1={HUB.x} y1={HUB.y} x2={nd.x} y2={nd.y} className="sn__spoke" />
              <line x1={nd.x} y1={nd.y} x2={HUB.x} y2={HUB.y} className="sn__flow" />
            </g>
          ))}
        </svg>

        <div className="sn__hub" style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }} aria-hidden="true">
          <span className="sn__hub-ring" />
          <span className="sn__hub-ring sn__hub-ring--2" />
          {live.map((l) => (
            <span key={l.key} className="sn__hub-hit" />
          ))}
          <span className="sn__hub-pill">
            <span className="sn__hub-core">{glyphs.hub}</span>
            <span className="sn__hub-label">
              Credentialing
              <br />
              Operations Suite
            </span>
          </span>
        </div>

        {nodes.map((nd, i) => (
          <div
            key={nd.id}
            className={`sn__node sn__node--${labelSide(nd)}${activeSpokes.has(nd.id) ? ' is-hot' : ''}`}
            style={{ left: `${nd.x}%`, top: `${nd.y}%`, ['--i' as string]: i } as CSSProperties}
            aria-hidden="true"
          >
            <span className="sn__tile">{nd.id === 'portal' ? <Mark size={26} /> : glyphs[nd.id]}</span>
            <span className="sn__label">
              <span className="sn__label-long">{nd.label}</span>
              <span className="sn__label-short">{nd.short}</span>
            </span>
          </div>
        ))}

        {!still &&
          live.map((l) => {
            const a = byId[l.from];
            const b = byId[l.to];
            const style = {
              '--x0': `${a.x}%`,
              '--y0': `${a.y}%`,
              '--xh': `${HUB.x}%`,
              '--yh': `${HUB.y}%`,
              '--x1': `${b.x}%`,
              '--y1': `${b.y}%`,
              animationDuration: `${TRAVEL_MS}ms`,
            } as CSSProperties;
            return (
              <span key={`p${l.key}`} className={`sn__packet${l.tone ? ` sn__packet--${l.tone}` : ''}`} style={style} aria-hidden="true">
                <i />
              </span>
            );
          })}

        {!still &&
          live.map((l) => {
            const b = byId[l.to];
            return (
              <span
                key={`s${l.key}`}
                className={`sn__status${b.x > 70 ? ' sn__status--left' : ''}${l.tone ? ` sn__status--${l.tone}` : ''}`}
                style={{ left: `${b.x}%`, top: `${b.y}%`, animationDelay: `${TRAVEL_MS - 380}ms` }}
                aria-hidden="true"
              >
                {l.tone ? '!' : '✓'} {l.status}
              </span>
            );
          })}
      </div>

      <div className="sn__feed" aria-hidden="true">
        <span className="sn__live">
          <i /> Live activity
        </span>
        <ul>
          {!still && feed.length === 0 && (
            <li>
              <strong>Watching for activity…</strong>
              <span>Documents move between products through the suite</span>
            </li>
          )}
          {(still ? script.slice(0, 1).map((f, i) => ({ ...f, key: i })) : feed.slice(0, 1)).map((f) => (
            <li key={f.key}>
              <strong>{f.doc}</strong>
              <span>
                {byId[f.from].short} → {byId[f.to].short} ·{' '}
                <em className={f.tone ? `sn__tone--${f.tone}` : 'sn__tone--ok'}>{f.status}</em>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="visual-note">Illustration · example activity</p>
    </figure>
  );
}
