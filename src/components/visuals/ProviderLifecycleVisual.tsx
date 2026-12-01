import { useEffect, useRef, useState } from 'react';
import { Icon } from '../ui/Icon';
import { StatusBadge, type Status } from '../ui/primitives';
import { AppHeader, VisualNote } from './AppChrome';

/**
 * Hero visual: an illustrative provider record with a clickable lifecycle rail.
 * All names and data are fictional sample data.
 */

interface Task {
  label: string;
  owner: string;
  status: Status;
  statusText: string;
}
interface Stage {
  id: string;
  label: string;
  module: string;
  state: 'done' | 'current' | 'upcoming';
  tasks: Task[];
}

const stages: Stage[] = [
  {
    id: 'application',
    label: 'Application',
    module: 'CAPSmart',
    state: 'done',
    tasks: [
      { label: 'Initial appointment application', owner: 'Applicant', status: 'done', statusText: 'Received' },
      { label: 'Application type: hospitalist template', owner: 'Medical staff office', status: 'done', statusText: 'Set' },
      { label: 'Attestation questions', owner: 'Applicant', status: 'done', statusText: 'Completed' },
    ],
  },
  {
    id: 'documents',
    label: 'Documents',
    module: 'CAPSmart',
    state: 'done',
    tasks: [
      { label: 'State medical license', owner: 'Applicant', status: 'done', statusText: 'Uploaded' },
      { label: 'DEA registration', owner: 'Applicant', status: 'done', statusText: 'Uploaded' },
      { label: 'Board certification', owner: 'Applicant', status: 'attention', statusText: 'Re-upload requested' },
      { label: 'Work history', owner: 'Applicant', status: 'done', statusText: 'Uploaded' },
    ],
  },
  {
    id: 'verification',
    label: 'Verification',
    module: 'CAPSmart',
    state: 'current',
    tasks: [
      { label: 'License', owner: 'J. Patel · MSO', status: 'done', statusText: 'Verified' },
      { label: 'Education & training', owner: 'J. Patel · MSO', status: 'active', statusText: 'In progress' },
      { label: 'Board certification', owner: 'J. Patel · MSO', status: 'waiting', statusText: 'Waiting on document' },
      { label: 'Sanctions & exclusions check', owner: 'J. Patel · MSO', status: 'done', statusText: 'Recorded' },
    ],
  },
  {
    id: 'review',
    label: 'Committee review',
    module: 'CAPSmart',
    state: 'upcoming',
    tasks: [
      { label: 'Department chair review', owner: 'Chief of Medicine', status: 'waiting', statusText: 'Not started' },
      { label: 'Credentials committee', owner: 'Committee', status: 'waiting', statusText: 'Next meeting' },
      { label: 'Board approval', owner: 'Board', status: 'waiting', statusText: 'Not started' },
    ],
  },
  {
    id: 'readiness',
    label: 'Policies & education',
    module: 'P&P · EduSmart · MDManager',
    state: 'upcoming',
    tasks: [
      { label: 'Code of conduct attestation', owner: 'P&P Manager', status: 'waiting', statusText: 'Queued' },
      { label: 'Orientation course', owner: 'EduSmart', status: 'waiting', statusText: 'Queued' },
      { label: 'Applicable medical directives', owner: 'MDManager', status: 'waiting', statusText: 'Queued' },
    ],
  },
  {
    id: 'ongoing',
    label: 'Ongoing requirements',
    module: 'Across modules',
    state: 'upcoming',
    tasks: [
      { label: 'License renewal reminder', owner: 'System', status: 'waiting', statusText: 'Scheduled' },
      { label: 'CME record', owner: 'EduSmart', status: 'waiting', statusText: 'Tracking' },
      { label: 'Reappointment cycle', owner: 'Medical staff office', status: 'waiting', statusText: 'Scheduled' },
    ],
  },
];

export function ProviderLifecycleVisual() {
  const [active, setActive] = useState('verification');
  const railRef = useRef<HTMLOListElement>(null);

  // On narrow screens the rail scrolls horizontally; keep the selected step visible
  // without scrolling the page itself.
  useEffect(() => {
    const rail = railRef.current;
    const btn = rail?.querySelector<HTMLElement>('.is-selected');
    if (!rail || !btn || rail.scrollWidth <= rail.clientWidth) return;
    rail.scrollLeft = btn.offsetLeft - rail.offsetLeft - 8;
  }, [active]);
  // Gentle 3D parallax: the stack follows the pointer on large screens (off for reduced motion).
  const sceneRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wide = window.matchMedia('(min-width: 1040px) and (hover: hover)');
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (reduce.matches || !wide.matches) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--ry', `${-16 + x * 8}deg`);
        el.style.setProperty('--rx', `${10 - y * 6}deg`);
      });
    };
    const onLeave = () => {
      el.style.removeProperty('--ry');
      el.style.removeProperty('--rx');
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const stage = stages.find((s) => s.id === active) ?? stages[2];
  const total = stages.flatMap((s) => s.tasks).length;
  const done = stages.flatMap((s) => s.tasks).filter((t) => t.status === 'done').length;

  return (
    <figure className="pv" aria-labelledby="pv-caption">
      <figcaption id="pv-caption" className="visually-hidden">
        Illustrative HapiCare interface with sample data: a provider record for a fictional physician, showing the
        lifecycle from application to ongoing requirements. Select a stage to see its tasks.
      </figcaption>
      <div className="pv__scene" ref={sceneRef}>
      <div className="pv__stage">
      <div className="pv__layer pv__layer--back" aria-hidden="true" />
      <div className="pv__layer pv__layer--mid" aria-hidden="true" />
      <div className="surface pv__window">
        <AppHeader module="CAPSmart" view="Provider file" tabs={['Overview', 'Documents', 'Activity']} />

        <div className="pv__body">
          <div className="pv__profile">
            <div className="pv__avatar" aria-hidden="true">
              AM
            </div>
            <div className="pv__who">
              <strong>Dr. Alex Morgan, MD</strong>
              <span>Internal Medicine · Initial appointment</span>
            </div>
            <StatusBadge status="active">In review</StatusBadge>
          </div>

          <div className="pv__progress">
            <div className="pv__progress-label">
              <span>Checklist</span>
              <span>
                {done} of {total} items complete
              </span>
            </div>
            <div className="meter" role="img" aria-label={`${done} of ${total} checklist items complete`}>
              <span style={{ width: `${(done / total) * 100}%` }} />
            </div>
          </div>

          <div className="pv__main">
            <ol className="pv__rail" aria-label="Lifecycle stages" ref={railRef}>
              {stages.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className={`pv__step pv__step--${s.state}${s.id === active ? ' is-selected' : ''}`}
                    aria-pressed={s.id === active}
                    onClick={() => setActive(s.id)}
                  >
                    <span className="pv__dot" aria-hidden="true">
                      {s.state === 'done' ? <Icon name="check" size={12} /> : null}
                    </span>
                    <span className="pv__step-label">{s.label}</span>
                    <span className="visually-hidden">
                      {s.state === 'done' ? ' (complete)' : s.state === 'current' ? ' (current stage)' : ' (upcoming)'}
                    </span>
                  </button>
                </li>
              ))}
            </ol>

            <div className="pv__detail" aria-live="polite">
              <div className="pv__detail-head">
                <strong>{stage.label}</strong>
                <span>{stage.module}</span>
              </div>
              <ul className="pv__tasks">
                {stage.tasks.map((t) => (
                  <li key={t.label}>
                    <div>
                      <span className="pv__task">{t.label}</span>
                      <span className="pv__owner">{t.owner}</span>
                    </div>
                    <StatusBadge status={t.status}>{t.statusText}</StatusBadge>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="pv__float pv__float--a" aria-hidden="true">
        <span className="pv__float-mod">P&amp;P Manager</span>
        <strong>Hand hygiene policy · v3</strong>
        <span className="pv__float-row">
          <Icon name="check" size={14} /> Attestation recorded
        </span>
      </div>
      <div className="pv__float pv__float--b" aria-hidden="true">
        <span className="pv__float-mod">EduSmart</span>
        <strong>New staff orientation</strong>
        <span className="mini-meter">
          <span style={{ width: '50%' }} />
        </span>
        <span className="pv__float-row muted">2 of 4 modules</span>
      </div>
      </div>
      <div className="pv__ground" aria-hidden="true" />
      </div>
      <VisualNote />
    </figure>
  );
}
