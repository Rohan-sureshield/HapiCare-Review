/**
 * One distinct, *live* interface illustration per module. Each loops through a short example story
 * (items get verified, attestations come in, courses complete) so visitors can see the module
 * working rather than read about it. All data is fictional sample data.
 * `compact` renders the card-sized variant.
 */
import type { ReactElement, ReactNode, Ref } from 'react';
import { Icon } from '../ui/Icon';
import { StatusBadge, type Status } from '../ui/primitives';
import { AppHeader, VisualNote } from './AppChrome';
import { useLiveTick } from '../../lib/motion';
import type { ModuleSlug } from '../../data/modules';

interface VisualProps {
  compact?: boolean;
}

function Surface({
  module,
  view,
  compact,
  children,
  label,
  innerRef,
  toast,
}: {
  module: string;
  view: string;
  compact?: boolean;
  children: ReactNode;
  label: string;
  innerRef: Ref<HTMLDivElement>;
  toast?: { key: number; text: string } | null;
}) {
  return (
    <div className={`mv-wrap${compact ? ' mv-wrap--compact' : ''}`} ref={innerRef}>
      <figure className={`surface mv${compact ? ' mv--compact' : ''}`} role="img" aria-label={label}>
        <AppHeader module={module} view={view} />
        <div className="mv__body">{children}</div>
        {toast && (
          <span key={toast.key} className="mv-toast" aria-hidden="true">
            <Icon name="check" size={13} />
            {toast.text}
          </span>
        )}
      </figure>
      {!compact && <VisualNote>Illustration · fictional sample data</VisualNote>}
    </div>
  );
}

/** A status badge that pops when its text changes. */
function LiveBadge({ st, txt }: { st: Status; txt: string }) {
  return (
    <span key={txt} className="mv-pop">
      <StatusBadge status={st}>{txt}</StatusBadge>
    </span>
  );
}

/* CAPSmart — checklist items move to verified one by one ------------------------ */
type Row = { item: string; owner: string; st: Status; txt: string };
const capBase: Row[] = [
  { item: 'State medical license', owner: 'Applicant', st: 'done', txt: 'Verified' },
  { item: 'Board certification', owner: 'Applicant', st: 'attention', txt: 'Missing' },
  { item: 'Education & training', owner: 'J. Patel', st: 'active', txt: 'In progress' },
  { item: 'Department chair review', owner: 'Chief, Surgery', st: 'waiting', txt: 'Queued' },
  { item: 'Credentials committee', owner: 'Committee', st: 'waiting', txt: 'Queued' },
];
const capSteps: { row: number; st: Status; txt: string; toast?: string }[] = [
  { row: 1, st: 'active', txt: 'Uploaded' },
  { row: 1, st: 'done', txt: 'Verified', toast: 'Board certification verified' },
  { row: 2, st: 'done', txt: 'Verified', toast: 'Education verified' },
  { row: 3, st: 'active', txt: 'In review' },
  { row: 3, st: 'done', txt: 'Approved', toast: 'Chair approved' },
  { row: 4, st: 'active', txt: 'On agenda' },
];

export function CapsmartVisual({ compact }: VisualProps) {
  const [ref, tick] = useLiveTick<HTMLDivElement>(1700);
  const phase = tick % (capSteps.length + 2);
  const rows = capBase.map((r) => ({ ...r }));
  let done = 7;
  let toast: string | undefined;
  for (let i = 0; i < Math.min(phase, capSteps.length); i++) {
    const s = capSteps[i];
    if (s.st === 'done' && rows[s.row].st !== 'done') done += 1;
    rows[s.row].st = s.st;
    rows[s.row].txt = s.txt;
    if (i === phase - 1) toast = s.toast;
  }
  const shown = compact ? rows.slice(0, 4) : rows;
  return (
    <Surface
      innerRef={ref}
      module="CAPSmart"
      view="Application checklist"
      compact={compact}
      toast={toast ? { key: tick, text: toast } : null}
      label="Illustrative CAPSmart checklist with sample data: application items, owners and statuses for a fictional applicant, moving to verified one by one."
    >
      <div className="mv-cap__head">
        <div>
          <strong>Dr. Priya Raman</strong>
          <span>General Surgery · Initial appointment</span>
        </div>
        <span className="mv-cap__pct">
          <b key={done} className="mv-pop">
            {done}
          </b>
          /12
        </span>
      </div>
      <div className="meter">
        <span style={{ width: `${(done / 12) * 100}%` }} />
      </div>
      <ul className="mv-rows">
        {shown.map((r) => (
          <li key={r.item}>
            <span className="mv-rows__item">{r.item}</span>
            {!compact && <span className="mv-rows__owner">{r.owner}</span>}
            <LiveBadge st={r.st} txt={r.txt} />
          </li>
        ))}
      </ul>
    </Surface>
  );
}

/* P&P Manager — attestations climb department by department ---------------------- */
const polBase = [
  { d: 'Emergency', v: 86 },
  { d: 'Surgery', v: 64 },
  { d: 'Medicine', v: 72 },
  { d: 'Pediatrics', v: 41 },
];
const polSteps = [
  [1, 9],
  [3, 14],
  [2, 8],
  [0, 6],
  [3, 15],
  [1, 11],
  [2, 12],
  [3, 18],
] as const;

export function PolicyVisual({ compact }: VisualProps) {
  const [ref, tick] = useLiveTick<HTMLDivElement>(1500);
  const phase = tick % (polSteps.length + 2);
  const depts = polBase.map((x) => ({ ...x }));
  let last = -1;
  for (let i = 0; i < Math.min(phase, polSteps.length); i++) {
    const [d, inc] = polSteps[i];
    depts[d].v = Math.min(100, depts[d].v + inc);
    last = d;
  }
  const total = Math.round(depts.reduce((a, x) => a + x.v, 0) / depts.length);
  return (
    <Surface
      innerRef={ref}
      module="P&P Manager"
      view="Acknowledgements"
      compact={compact}
      toast={last >= 0 && phase <= polSteps.length ? { key: tick, text: `New attestation · ${depts[last].d}` } : null}
      label="Illustrative P&P Manager view with sample data: a policy at version 3 and acknowledgement progress by department rising as staff attest."
    >
      <div className="mv-pol__doc">
        <Icon name="scroll" size={18} />
        <div>
          <strong>Hand hygiene policy</strong>
          <span>Clinical staff · all departments</span>
        </div>
        <span className="mv-pol__ver">v3</span>
      </div>
      {!compact && (
        <div className="mv-pol__sum">
          <ol className="mv-pol__versions" aria-hidden="true">
            <li>v1 · retired</li>
            <li>v2 · retired</li>
            <li className="is-current">v3 · current</li>
          </ol>
          <span className="mv-pol__total">
            <b key={total} className="mv-pop">
              {total}%
            </b>{' '}
            acknowledged
          </span>
        </div>
      )}
      <ul className="mv-bars">
        {depts.map((x, i) => (
          <li key={x.d} className={i === last && phase <= polSteps.length ? 'is-hot' : undefined}>
            <span>{x.d}</span>
            <span className="mv-bars__track">
              <span style={{ width: `${x.v}%` }} />
            </span>
            <span className="mv-bars__val">{x.v}%</span>
          </li>
        ))}
      </ul>
    </Surface>
  );
}

/* EduSmart — modules complete, ring fills, CME logged ------------------------------ */
const eduMods = ['Welcome & medical staff bylaws', 'Documentation standards', 'Infection prevention', 'EHR essentials'];

export function EduVisual({ compact }: VisualProps) {
  const [ref, tick] = useLiveTick<HTMLDivElement>(1800);
  const phase = tick % 6; // 0-1: 2 done, 2-3: 3 done, 4-5: 4 done
  const doneCount = phase < 2 ? 2 : phase < 4 ? 3 : 4;
  const C = 97.4;
  return (
    <Surface
      innerRef={ref}
      module="EduSmart"
      view="Course progress"
      compact={compact}
      toast={phase === 2 || phase === 4 ? { key: tick, text: phase === 4 ? 'Course complete · CME logged' : 'Module complete' } : null}
      label="Illustrative EduSmart course with sample data: four orientation modules completing one by one, with a CME record."
    >
      <div className="mv-edu">
        <div className="ring" role="presentation">
          <svg viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="15.5" className="ring__track" />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              className="ring__val"
              strokeDasharray={`${(doneCount / 4) * C} ${C}`}
            />
          </svg>
          <span key={doneCount} className="mv-pop">
            {doneCount}/4
          </span>
        </div>
        <div>
          <strong>New staff orientation</strong>
          <span>Assigned to: April hospitalist cohort</span>
        </div>
      </div>
      <ul className="mv-steps">
        {eduMods.map((m, i) => {
          const st = i < doneCount ? 'done' : i === doneCount ? 'active' : 'waiting';
          return (
            <li key={m} className={`is-${st}`}>
              <span className="mv-steps__dot" aria-hidden="true">
                {st === 'done' && <Icon name="check" size={11} />}
              </span>
              {m}
            </li>
          );
        })}
      </ul>
      {!compact && (
        <div className={`mv-edu__cme${doneCount === 4 ? ' is-on' : ''}`}>
          <Icon name="graduation" size={16} />
          <span>CME record</span>
          <b key={doneCount === 4 ? 'y' : 'n'} className="mv-pop">
            {doneCount === 4 ? '+1.5 credits logged' : 'Awaiting completion'}
          </b>
        </div>
      )}
    </Surface>
  );
}

/* MDManager — staff move from assigned to attested --------------------------------- */
const mdPeople = ['R. Okafor, RN', 'L. Chen, MD', 'S. Alvarez, RN', 'D. Kim, PA'];
const mdStart = [2, 2, 1, 0]; // 0 assigned, 1 viewed, 2 attested
const mdSteps = [
  [2, 2],
  [3, 1],
  [3, 2],
] as const;
const mdLabel: { st: Status; t: string }[] = [
  { st: 'waiting', t: 'Assigned' },
  { st: 'active', t: 'Viewed' },
  { st: 'done', t: 'Attested' },
];

export function DirectiveVisual({ compact }: VisualProps) {
  const [ref, tick] = useLiveTick<HTMLDivElement>(1800);
  const phase = tick % (mdSteps.length + 2);
  const state = [...mdStart];
  let toast: string | null = null;
  for (let i = 0; i < Math.min(phase, mdSteps.length); i++) {
    state[mdSteps[i][0]] = mdSteps[i][1];
    if (i === phase - 1 && mdSteps[i][1] === 2) toast = `${mdPeople[mdSteps[i][0]].split(',')[0]} attested`;
  }
  const attested = state.filter((s) => s === 2).length;
  const people = compact ? mdPeople.slice(0, 3) : mdPeople;
  return (
    <Surface
      innerRef={ref}
      module="MDManager"
      view="Directive attestations"
      compact={compact}
      toast={toast ? { key: tick, text: toast } : null}
      label="Illustrative MDManager view with sample data: a medical directive assigned to emergency department staff, with each person moving from assigned to attested."
    >
      <div className="mv-md__doc">
        <span className="mv-md__tag">Directive</span>
        <strong>ED sepsis screening directive</strong>
        <span className="mv-md__aud">
          <span className="chip">ED nursing</span>
          <span className="chip">ED physicians</span>
          {!compact && <span className="chip">APPs</span>}
        </span>
      </div>
      <div className="mv-md__count">
        <span className="meter">
          <span style={{ width: `${(attested / 4) * 100}%` }} />
        </span>
        <b key={attested} className="mv-pop">
          {attested} of 4 attested
        </b>
      </div>
      <ul className="mv-rows mv-rows--tight">
        {people.map((n, i) => (
          <li key={n}>
            <span className="mv-rows__item">{n}</span>
            <LiveBadge st={mdLabel[state[i]].st} txt={mdLabel[state[i]].t} />
          </li>
        ))}
      </ul>
    </Surface>
  );
}

/* Document Vault — an upload arrives, gets verified; an expiring item gets a renewal --- */
const vaultDocs: { name: string; exp: string }[] = [
  { name: 'State medical license', exp: 'Mar 2027' },
  { name: 'DEA registration', exp: 'Dec 2026' },
  { name: 'Board certification', exp: 'Jun 2029' },
  { name: 'ACLS certificate', exp: 'In 45 days' },
];

export function VaultVisual({ compact }: VisualProps) {
  const [ref, tick] = useLiveTick<HTMLDivElement>(1700);
  const phase = tick % 6;
  const uploaded = phase >= 1;
  const verified = phase >= 2;
  const renewed = phase >= 4;
  const rows = vaultDocs.map((d, i) => {
    if (i === 3) return { ...d, exp: renewed ? 'Jan 2029' : d.exp, st: (renewed ? 'done' : phase === 3 ? 'active' : 'attention') as Status, txt: renewed ? 'Renewed' : phase === 3 ? 'Requested' : 'Expiring' };
    return { ...d, st: 'done' as Status, txt: 'Verified' };
  });
  const toast = phase === 1 ? 'Uploaded via Provider Portal' : phase === 3 ? 'Renewal requested from provider' : phase === 4 ? 'ACLS renewed' : null;
  const shown = compact ? rows.slice(1) : rows;
  return (
    <Surface
      innerRef={ref}
      module="Document Vault"
      view="Dr. Alex Morgan"
      compact={compact}
      toast={toast ? { key: tick, text: toast } : null}
      label="Illustrative Document Vault with sample data: a provider's documents with verification status and expiry dates; a new upload is verified and an expiring certificate is renewed."
    >
      <div className="mv-vault__head">
        <Icon name="lock" size={16} />
        <span>
          <b key={uploaded ? 'u' : 'n'} className="mv-pop">
            {uploaded ? 12 : 11}
          </b>{' '}
          documents · encrypted
        </span>
      </div>
      {uploaded && (
        <div className={`mv-vault__new${verified ? ' is-done' : ''}`}>
          <Icon name="file" size={15} />
          <span className="mv-rows__item">Malpractice insurance certificate</span>
          <LiveBadge st={verified ? 'done' : 'active'} txt={verified ? 'Verified' : 'Verifying'} />
        </div>
      )}
      <ul className="mv-rows">
        {shown.map((r) => (
          <li key={r.name}>
            <span className="mv-rows__item">{r.name}</span>
            {!compact && <span className="mv-rows__owner">{r.exp}</span>}
            <LiveBadge st={r.st} txt={r.txt} />
          </li>
        ))}
      </ul>
    </Surface>
  );
}

/* Provider Portal — the provider's own task list ticking off ------------------------- */
const portalTasks: { t: string; icon: 'file' | 'scroll' | 'pen' | 'graduation' | 'contract' }[] = [
  { t: 'Upload DEA certificate', icon: 'file' },
  { t: 'Attest: Code of conduct v4', icon: 'scroll' },
  { t: 'Attest: ED sepsis directive', icon: 'pen' },
  { t: 'Orientation: module 3 of 4', icon: 'graduation' },
  { t: 'Sign employment agreement', icon: 'contract' },
];

export function PortalVisual({ compact }: VisualProps) {
  const [ref, tick] = useLiveTick<HTMLDivElement>(1500);
  const phase = tick % (portalTasks.length + 3);
  const done = Math.min(phase, portalTasks.length);
  const C = 97.4;
  const tasks = compact ? portalTasks.slice(0, 4) : portalTasks;
  return (
    <Surface
      innerRef={ref}
      module="Provider Portal"
      view="My requirements"
      compact={compact}
      toast={phase >= 1 && phase <= portalTasks.length ? { key: tick, text: `Done: ${portalTasks[phase - 1].t}` } : null}
      label="Illustrative Provider Portal with sample data: a provider's list of required documents, attestations, training and signatures being completed one by one."
    >
      <div className="mv-portal__head">
        <div className="ring" role="presentation">
          <svg viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="15.5" className="ring__track" />
            <circle cx="18" cy="18" r="15.5" className="ring__val" strokeDasharray={`${(done / portalTasks.length) * C} ${C}`} />
          </svg>
          <span key={done} className="mv-pop">
            {done}/{portalTasks.length}
          </span>
        </div>
        <div>
          <strong>Welcome back, Dr. Morgan</strong>
          <span>{done === portalTasks.length ? 'All set for your start date' : `${portalTasks.length - done} items before your start date`}</span>
        </div>
      </div>
      <ul className="mv-tasks">
        {tasks.map((t, i) => (
          <li key={t.t} className={i < done ? 'is-done' : i === done ? 'is-next' : undefined}>
            <span className="mv-tasks__ico">
              <Icon name={i < done ? 'check' : t.icon} size={14} />
            </span>
            <span className="mv-rows__item">{t.t}</span>
            {i === done && <span className="mv-tasks__go">Start</span>}
          </li>
        ))}
      </ul>
    </Surface>
  );
}

/* Event & Grand Rounds Manager — attendance builds, CME is sent ---------------------- */
const attendees = ['AM', 'PR', 'JO', 'KL', 'MS', 'RC', 'LT', 'DK'];

export function EventVisual({ compact }: VisualProps) {
  const [ref, tick] = useLiveTick<HTMLDivElement>(1100);
  const phase = tick % 12;
  const shown = Math.min(attendees.length, phase);
  const count = [0, 6, 13, 19, 24, 29, 34, 38, 42, 42, 42, 42][phase];
  const sent = phase >= 9;
  return (
    <Surface
      innerRef={ref}
      module="Events"
      view="Grand rounds"
      compact={compact}
      toast={phase === 9 ? { key: tick, text: '42 CME records sent to EduSmart' } : null}
      label="Illustrative Event and Grand Rounds Manager with sample data: medicine grand rounds with attendance rising as providers check in, then CME credit sent to EduSmart."
    >
      <div className="mv-ev__card">
        <div className="mv-ev__date">
          <span>THU</span>
          <b>14</b>
        </div>
        <div>
          <strong>Medicine Grand Rounds</strong>
          <span>7:30 AM · Auditorium B · 1.0 CME</span>
        </div>
      </div>
      <div className="mv-ev__count">
        <span>
          <b key={count} className="mv-pop">
            {count}
          </b>{' '}
          checked in
        </span>
        <span className="mv-ev__faces" aria-hidden="true">
          {attendees.slice(0, shown).map((a) => (
            <i key={a}>{a}</i>
          ))}
        </span>
      </div>
      <div className="meter">
        <span style={{ width: `${(count / 50) * 100}%` }} />
      </div>
      {!compact && (
        <div className={`mv-edu__cme${sent ? ' is-on' : ''}`}>
          <Icon name="graduation" size={16} />
          <span>CME credit</span>
          <b key={sent ? 's' : 'w'} className="mv-pop">
            {sent ? 'Sent to EduSmart' : 'After the session'}
          </b>
        </div>
      )}
    </Surface>
  );
}

/* Integrity Monitoring — sources rechecked one by one; one potential match reviewed ---- */
const sources = ['State medical board', 'DEA registration', 'OIG LEIE', 'SAM.gov', 'State Medicaid exclusions'];

export function IntegrityVisual({ compact }: VisualProps) {
  const [ref, tick] = useLiveTick<HTMLDivElement>(1300);
  const phase = tick % (sources.length + 4);
  const rows = compact ? sources.slice(0, 4) : sources;
  const state = (i: number): { st: Status; t: string } => {
    if (phase === i) return { st: 'active', t: 'Checking' };
    if (i === 2 && phase > 2) {
      if (phase <= 4) return { st: 'attention', t: 'Potential match' };
      if (phase <= 5) return { st: 'active', t: 'In review' };
      return { st: 'done', t: 'Cleared' };
    }
    if (phase > i) return { st: 'done', t: i < 2 ? 'Active' : 'No match' };
    return { st: 'waiting', t: 'Queued' };
  };
  const toast = phase === 3 ? 'Potential match sent for review' : phase === 6 ? 'Cleared by J. Patel · recorded' : null;
  return (
    <Surface
      innerRef={ref}
      module="Integrity Monitoring"
      view="Dr. Alex Morgan"
      compact={compact}
      toast={toast ? { key: tick, text: toast } : null}
      label="Illustrative Integrity Monitoring view with sample data: a provider's license and exclusion sources rechecked one by one; one potential match is reviewed and cleared."
    >
      <div className="mv-int__head">
        <span className="mv-int__pulse" aria-hidden="true" />
        <span>Continuous checks · powered by IntegrityShield</span>
      </div>
      <ul className="mv-rows mv-int__rows">
        {rows.map((src, i) => {
          const x = state(i);
          return (
            <li key={src} className={phase === i ? 'is-scan' : undefined}>
              <span className="mv-rows__item">{src}</span>
              <LiveBadge st={x.st} txt={x.t} />
            </li>
          );
        })}
      </ul>
    </Surface>
  );
}

/* Contract Manager — agreement moves through its lifecycle ---------------------------- */
const contractSteps = ['Draft', 'Review', 'Signed', 'Active'];

export function ContractVisual({ compact }: VisualProps) {
  const [ref, tick] = useLiveTick<HTMLDivElement>(1600);
  const phase = tick % 7;
  const step = Math.min(phase, 3);
  const toast = phase === 2 ? 'Signed by both parties' : phase === 4 ? 'Renewal reminder set for Oct 1' : null;
  return (
    <Surface
      innerRef={ref}
      module="Contract Manager"
      view="Agreements"
      compact={compact}
      toast={toast ? { key: tick, text: toast } : null}
      label="Illustrative Contract Manager with sample data: a hospitalist employment agreement moving from draft to review to signed to active, with key dates."
    >
      <div className="mv-ct__doc">
        <Icon name="contract" size={18} />
        <div>
          <strong>Hospitalist employment agreement</strong>
          <span>Dr. Alex Morgan · Internal Medicine</span>
        </div>
      </div>
      <ol className="mv-ct__steps" aria-hidden="true">
        {contractSteps.map((x, i) => (
          <li key={x} className={i < step ? 'is-done' : i === step ? 'is-on' : undefined}>
            <span />
            {x}
          </li>
        ))}
      </ol>
      {step >= 2 && (
        <div className="mv-ct__sig">
          <svg viewBox="0 0 120 30" aria-hidden="true">
            <path d="M4 22c10-16 14 8 22-2s10-12 16 0 14-10 20-4 8 10 14 2 10-8 16-2 10 6 20-2" pathLength={1} />
          </svg>
          <span>Signed copy stored in Document Vault</span>
        </div>
      )}
      {!compact && (
        <dl className="mv-ct__dates">
          <div>
            <dt>Effective</dt>
            <dd>Jan 1, 2026</dd>
          </div>
          <div className={phase >= 4 ? 'is-hot' : undefined}>
            <dt>Renewal notice</dt>
            <dd>Oct 1, 2026</dd>
          </div>
          <div>
            <dt>Term ends</dt>
            <dd>Dec 31, 2026</dd>
          </div>
        </dl>
      )}
    </Surface>
  );
}

export const moduleVisuals: Record<ModuleSlug, (p: VisualProps) => ReactElement> = {
  capsmart: CapsmartVisual,
  'policy-compliance': PolicyVisual,
  edusmart: EduVisual,
  mdmanager: DirectiveVisual,
  'document-vault': VaultVisual,
  'provider-portal': PortalVisual,
  'event-manager': EventVisual,
  'integrity-monitoring': IntegrityVisual,
  'contract-manager': ContractVisual,
};
