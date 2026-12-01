/**
 * Small animated scenes that show a problem or a platform foundation instead of describing it.
 * Illustrations only; names and numbers are fictional.
 */
import type { CSSProperties } from 'react';
import { Icon, type IconName } from '../ui/Icon';
import { useLiveTick } from '../../lib/motion';
import type { ModuleSlug } from '../../data/modules';

const v = (o: Record<string, string | number>) => o as CSSProperties;

/* CAPSmart problem: a file bouncing between people ------------------------------- */
function HandoffScene() {
  const [ref, tick] = useLiveTick<HTMLDivElement>(1200);
  const people: { icon: IconName; t: string }[] = [
    { icon: 'users', t: 'Applicant' },
    { icon: 'clipboard', t: 'Medical staff office' },
    { icon: 'building', t: 'Department chair' },
    { icon: 'layers', t: 'Committee' },
  ];
  return (
    <div className="pb pb--hand" ref={ref}>
      <div className="pb-hand__row">
        {people.map((p) => (
          <span key={p.t} className="pb-hand__p">
            <span className="pb-hand__ico">
              <Icon name={p.icon} size={18} />
            </span>
            {p.t}
          </span>
        ))}
        <span className="pb-hand__env" aria-hidden="true">
          <Icon name="inbox" size={16} />
        </span>
      </div>
      <p className="pb__chip pb__chip--warn">
        <Icon name="clock" size={14} /> Waiting on board certification · Day <b key={tick}>{12 + (tick % 9)}</b>
      </p>
    </div>
  );
}

/* P&P problem: which version did anyone read? -------------------------------------- */
function VersionScene() {
  const names = ['A. Rivera', 'B. Chen', 'C. Okafor', 'D. Patel'];
  return (
    <div className="pb pb--ver">
      <div className="pb-ver__stack" aria-hidden="true">
        {['v1', 'v2', 'v3'].map((x, i) => (
          <span key={x} className="pb-ver__sheet" style={v({ '--i': i })}>
            <b>Hand hygiene policy</b>
            <i />
            <i />
            <i />
            <em>{x}</em>
          </span>
        ))}
      </div>
      <ul className="pb-ver__names">
        {names.map((n, i) => (
          <li key={n} style={v({ '--i': i })}>
            {n}
            <span>?</span>
          </li>
        ))}
      </ul>
      <p className="pb__chip pb__chip--warn">
        <Icon name="alert" size={14} /> Who has acknowledged v3?
      </p>
    </div>
  );
}

/* EduSmart problem: training lives in another system --------------------------------- */
function SplitScene() {
  return (
    <div className="pb pb--split">
      <div className="pb-split__row">
        <span className="pb-split__box">
          <Icon name="graduation" size={20} />
          Learning system
          <small>Completions</small>
        </span>
        <span className="pb-split__gap" aria-hidden="true">
          <span className="pb-split__pkt">CSV</span>
          <span className="pb-split__break">
            <Icon name="close" size={14} />
          </span>
        </span>
        <span className="pb-split__box">
          <Icon name="file" size={20} />
          Medical staff file
          <small>Reappointment</small>
        </span>
      </div>
      <p className="pb__chip pb__chip--warn">
        <Icon name="alert" size={14} /> Reconciled by hand before every audit
      </p>
    </div>
  );
}

/* MDManager problem: paper sign-off sheet with gaps ---------------------------------- */
function SheetScene() {
  const rows = ['R. Okafor, RN', 'L. Chen, MD', 'S. Alvarez, RN', 'D. Kim, PA'];
  return (
    <div className="pb pb--sheet">
      <div className="pb-sheet__paper">
        <b>ED sepsis directive · sign-off sheet</b>
        <ul>
          {rows.map((r, i) => (
            <li key={r} className={i === 2 ? 'is-missing' : undefined} style={v({ '--i': i })}>
              <span>{r}</span>
              {i === 2 ? (
                <em>missing</em>
              ) : (
                <svg viewBox="0 0 60 16" aria-hidden="true">
                  <path d="M2 11c6-9 9 6 14-1s7-6 10 1 8-7 12-2 6 5 9-1 6-3 11 1" pathLength={1} />
                </svg>
              )}
            </li>
          ))}
        </ul>
      </div>
      <p className="pb__chip pb__chip--warn">
        <Icon name="alert" size={14} /> Paper, binders and one missing signature
      </p>
    </div>
  );
}

/* Generic scene: the same information scattered across places --------------------- */
const scatter: Partial<Record<ModuleSlug, { chips: { icon: IconName; t: string }[]; warn: string }>> = {
  'document-vault': {
    chips: [
      { icon: 'inbox', t: 'Email attachment' },
      { icon: 'file', t: 'Shared drive' },
      { icon: 'clipboard', t: 'Desk folder' },
      { icon: 'layers', t: 'Old system' },
    ],
    warn: 'Which copy is current?',
  },
  'provider-portal': {
    chips: [
      { icon: 'inbox', t: 'Email: upload DEA' },
      { icon: 'scroll', t: 'Email: sign policy' },
      { icon: 'graduation', t: 'Email: finish course' },
      { icon: 'clock', t: 'Reminder #3' },
    ],
    warn: 'Every item is a separate follow-up',
  },
  'event-manager': {
    chips: [
      { icon: 'clipboard', t: 'Paper sign-in sheet' },
      { icon: 'chart', t: 'Attendance spreadsheet' },
      { icon: 'graduation', t: 'CME certificates' },
      { icon: 'inbox', t: '“Was I there?” emails' },
    ],
    warn: 'Attendance retyped by hand',
  },
  'integrity-monitoring': {
    chips: [
      { icon: 'search', t: 'OIG LEIE' },
      { icon: 'search', t: 'SAM.gov' },
      { icon: 'search', t: 'State boards' },
      { icon: 'search', t: 'Medicaid lists' },
    ],
    warn: 'Checked by hand, once per cycle',
  },
  'contract-manager': {
    chips: [
      { icon: 'file', t: 'Signed PDF' },
      { icon: 'calendar', t: 'Calendar reminder' },
      { icon: 'layers', t: 'Shared drive' },
      { icon: 'inbox', t: 'Email thread' },
    ],
    warn: 'Renewal date found too late',
  },
};

function ScatterScene({ slug }: { slug: ModuleSlug }) {
  const c = scatter[slug]!;
  return (
    <div className="pb pb--scatter">
      <ul className="pb-scat">
        {c.chips.map((x, i) => (
          <li key={x.t} style={v({ '--i': i })}>
            <Icon name={x.icon} size={15} />
            {x.t}
            <span className="pb-scat__q">?</span>
          </li>
        ))}
      </ul>
      <p className="pb__chip pb__chip--warn">
        <Icon name="alert" size={14} /> {c.warn}
      </p>
    </div>
  );
}

export function ProblemVisual({ slug }: { slug: ModuleSlug }) {
  const scene =
    slug === 'capsmart' ? (
      <HandoffScene />
    ) : slug === 'policy-compliance' ? (
      <VersionScene />
    ) : slug === 'edusmart' ? (
      <SplitScene />
    ) : slug === 'mdmanager' ? (
      <SheetScene />
    ) : (
      <ScatterScene slug={slug} />
    );
  return (
    <figure className="pb-fig" role="img" aria-label="Illustration of the problem described in this section.">
      {scene}
      <p className="visual-note">Illustration · without a connected platform</p>
    </figure>
  );
}

/* Platform foundations ------------------------------------------------------------------ */
export function VaultMini() {
  const [ref, tick] = useLiveTick<HTMLDivElement>(1400);
  const docs = ['License', 'DEA', 'Board cert'];
  return (
    <div className="fm fm--vault" ref={ref} aria-hidden="true">
      {docs.map((d, i) => (
        <span key={d} className="fm-vault__doc" style={v({ '--i': i })}>
          {d}
        </span>
      ))}
      <span className="fm-vault__box">
        <Icon name="shield" size={18} />
        <b key={tick} className="mv-pop">
          {128 + (tick % 20)}
        </b>
        documents
      </span>
    </div>
  );
}

export function DashMini() {
  return (
    <div className="fm fm--dash" aria-hidden="true">
      {[62, 84, 45, 70, 92, 58].map((h, i) => (
        <span key={i} style={v({ '--h': `${h}%`, '--i': i })} />
      ))}
    </div>
  );
}

export function LinkMini() {
  return (
    <div className="fm fm--link" aria-hidden="true">
      <span className="fm-link__hub">
        <Icon name="plug" size={18} />
      </span>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="fm-link__sat" style={v({ '--i': i })} />
      ))}
    </div>
  );
}
