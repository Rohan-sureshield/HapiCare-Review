import type { CSSProperties } from 'react';
import { Link } from '../../lib/router';
import { Icon, type IconName } from '../ui/Icon';
import { AppHeader } from './AppChrome';

/* Lifecycle flow (homepage + platform) ----------------------------------------- */

const lifecycle: { n: string; title: string; text: string; icon: IconName; mods: { name: string; to: string }[] }[] = [
  {
    n: '01',
    title: 'Apply',
    text: 'Applicant information and documents collected against a checklist.',
    icon: 'inbox',
    mods: [{ name: 'CAPSmart', to: '/platform/capsmart' }],
  },
  {
    n: '02',
    title: 'Verify',
    text: 'Verification status recorded against each credential, with owners and follow-ups.',
    icon: 'shield',
    mods: [{ name: 'CAPSmart', to: '/platform/capsmart' }],
  },
  {
    n: '03',
    title: 'Review & approve',
    text: 'Files routed to department, committee and board. Decisions stay with your reviewers.',
    icon: 'users',
    mods: [{ name: 'CAPSmart', to: '/platform/capsmart' }],
  },
  {
    n: '04',
    title: 'Prepare',
    text: 'Policies acknowledged, directives attested, orientation completed.',
    icon: 'clipboard',
    mods: [
      { name: 'P&P Manager', to: '/platform/policy-compliance' },
      { name: 'MDManager', to: '/platform/mdmanager' },
      { name: 'EduSmart', to: '/platform/edusmart' },
    ],
  },
  {
    n: '05',
    title: 'Maintain',
    text: 'Expirations tracked, CME recorded, reappointment prepared ahead of time.',
    icon: 'calendar',
    mods: [
      { name: 'CAPSmart', to: '/platform/capsmart' },
      { name: 'EduSmart', to: '/platform/edusmart' },
    ],
  },
];

export function LifecycleFlow() {
  return (
    <div className="flow">
      <ol className="flow__list">
        {lifecycle.map((s) => (
          <li key={s.n} className="flow__step">
            <div className="flow__icon">
              <Icon name={s.icon} size={20} />
            </div>
            <span className="flow__n">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <div className="flow__mods">
              {s.mods.map((m) => (
                <Link key={m.name} to={m.to} className="chip chip--link">
                  {m.name}
                </Link>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <p className="flow__note">
        <Icon name="info" size={16} />
        <span>
          Payer enrollment is a related but separate process from hospital credentialing.{' '}
          <Link to="/resources/credentialing-vs-payer-enrollment">Why they differ</Link>.
        </span>
      </p>
    </div>
  );
}

/* Readiness ring (platform page, about page) ---------------------------------------
 * One provider at the centre; each module is an arc showing how complete that part of the
 * provider's file is. Original to HapiCare (replaces an earlier hub-and-spoke diagram that
 * resembled the IntegrityShield "integrated solution" graphic).
 */

const CX = 300;
const CY = 180;
const R = 118;
const polar = (deg: number, r = R) => {
  const t = (deg * Math.PI) / 180;
  return [CX + r * Math.cos(t), CY + r * Math.sin(t)] as const;
};
const arc = (from: number, to: number) => {
  const [x1, y1] = polar(from);
  const [x2, y2] = polar(to);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${R} ${R} 0 ${to - from > 180 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};

const ringSegments = [
  { mid: -135, name: 'CAPSmart', sub: 'Credentialing file', value: 0.67, status: '8 of 12 items' },
  { mid: -45, name: 'P&P Manager', sub: 'Policy attestations', value: 1, status: 'All attested' },
  { mid: 45, name: 'EduSmart', sub: 'Training & CME', value: 0.5, status: '2 of 4 courses' },
  { mid: 135, name: 'MDManager', sub: 'Medical directives', value: 0.75, status: '3 of 4 attested' },
];

export function ConnectedPlatformVisual() {
  return (
    <figure className="ring-vis">
      <svg viewBox="0 0 600 360" role="img" aria-labelledby="ring-title ring-desc">
        <title id="ring-title">One provider file across four modules</title>
        <desc id="ring-desc">
          Illustration with sample data. A fictional provider sits at the centre. Around them, four arcs show progress in
          each module: CAPSmart credentialing file 8 of 12 items, P&amp;P Manager policy attestations all attested,
          EduSmart training 2 of 4 courses, MDManager medical directives 3 of 4 attested.
        </desc>
        <defs>
          <linearGradient id="ringCore" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0995bc" />
            <stop offset="1" stopColor="#06617a" />
          </linearGradient>
        </defs>
        <circle cx={CX} cy={CY} r={R + 26} className="ring-vis__halo" />
        {ringSegments.map((g) => {
          const from = g.mid - 40;
          const to = g.mid + 40;
          const [lx, ly] = polar(g.mid, 182);
          const right = lx > CX;
          const [tx, ty] = polar(g.mid, R + 20);
          return (
            <g key={g.name}>
              <path d={arc(from, to)} className="ring-vis__track" />
              <path d={arc(from, from + 80 * g.value)} className="ring-vis__fill" pathLength={1} />
              <line x1={tx} y1={ty} x2={lx + (right ? -6 : 6)} y2={ly} className="ring-vis__lead" />
              <text x={lx} y={ly - 10} textAnchor={right ? 'start' : 'end'} className="ring-vis__name">
                {g.name}
              </text>
              <text x={lx} y={ly + 8} textAnchor={right ? 'start' : 'end'} className="ring-vis__sub">
                {g.sub}
              </text>
              <text x={lx} y={ly + 25} textAnchor={right ? 'start' : 'end'} className="ring-vis__stat">
                {g.status}
              </text>
            </g>
          );
        })}
        <circle cx={CX} cy={CY} r="74" fill="url(#ringCore)" />
        <text x={CX} y={CY - 14} textAnchor="middle" className="ring-vis__init">
          AM
        </text>
        <text x={CX} y={CY + 12} textAnchor="middle" className="ring-vis__core-t">
          Dr. Alex Morgan
        </text>
        <text x={CX} y={CY + 30} textAnchor="middle" className="ring-vis__core-s">
          one provider file
        </text>
      </svg>
      <p className="visual-note">Illustration · fictional provider and sample data</p>
    </figure>
  );
}

/* Before / after (homepage "why connected") ------------------------------------- */

export function BeforeAfterVisual() {
  const scattered: { label: string; icon: IconName }[] = [
    { label: 'Email threads', icon: 'inbox' },
    { label: 'Tracking spreadsheet', icon: 'chart' },
    { label: 'Shared drive', icon: 'file' },
    { label: 'Separate LMS', icon: 'graduation' },
    { label: 'Paper sign-off sheets', icon: 'pen' },
  ];
  return (
    <div className="ba" role="img" aria-label="Before: provider information spread across email, spreadsheets, shared drives, a separate learning system and paper. After: one provider record with checklist, attestations and training together.">
      <div className="ba__col ba__col--before" aria-hidden="true">
        <span className="ba__label">Disconnected</span>
        <ul>
          {scattered.map((s, i) => (
            <li key={s.label} style={{ ['--i' as string]: i } as CSSProperties}>
              <Icon name={s.icon} size={16} />
              {s.label}
            </li>
          ))}
        </ul>
      </div>
      <div className="ba__arrow" aria-hidden="true">
        <Icon name="arrowRight" size={22} />
      </div>
      <div className="ba__col ba__col--after" aria-hidden="true">
        <span className="ba__label">Connected</span>
        <div className="ba__record">
          <strong>One provider record</strong>
          <ul>
            <li>
              <Icon name="check" size={14} /> Checklist &amp; documents
            </li>
            <li>
              <Icon name="check" size={14} /> Review &amp; decisions
            </li>
            <li>
              <Icon name="check" size={14} /> Policy &amp; directive attestations
            </li>
            <li>
              <Icon name="check" size={14} /> Training &amp; CME
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* Integration planning panel ----------------------------------------------------------
 * Shows connection areas as items to confirm per environment rather than in/out data arrows.
 */

const connectionRows: { icon: IconName; name: string; sub: string }[] = [
  { icon: 'users', name: 'HR & onboarding', sub: 'New staff records and start dates' },
  { icon: 'graduation', name: 'Learning content', sub: 'Courses and completion records' },
  { icon: 'shield', name: 'Screening & monitoring', sub: 'Sanctions, exclusions, licensure' },
  { icon: 'calendar', name: 'Scheduling', sub: 'Credential status where shifts are planned' },
  { icon: 'file', name: 'Documents & e-signature', sub: 'Collecting and signing documents' },
];

export function IntegrationVisual({ partner }: { partner?: { name: string; sub: string; note: string } }) {
  const rows = partner
    ? connectionRows.map((r) => (r.icon === 'shield' ? { ...r, name: partner.name, sub: partner.sub } : r))
    : connectionRows;
  return (
    <figure className="conn-vis">
      <div className="surface" role="img" aria-label="Illustration: a HapiCare integration plan listing connection areas, each to be confirmed for the organization's environment.">
        <AppHeader module="HapiCare" view="Connection plan" />
        <ul className="conn-vis__list">
          {rows.map((r) => {
            const isPartner = partner && r.name === partner.name;
            return (
              <li key={r.name} className={isPartner ? 'is-partner' : undefined}>
                <span className="conn-vis__icon">
                  <Icon name={r.icon} size={16} />
                </span>
                <span className="conn-vis__txt">
                  <strong>{r.name}</strong>
                  <span>{r.sub}</span>
                </span>
                <span className={`status status--${isPartner ? 'attention' : 'waiting'}`}>
                  <Icon name={isPartner ? 'info' : 'clock'} size={13} />
                  {isPartner ? partner!.note : 'To confirm'}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="visual-note">Illustration · areas to discuss, not a list of live integrations</p>
    </figure>
  );
}
