/**
 * Auto-advancing, clickable sequences used to *show* a workflow instead of listing it.
 * They advance only while on screen, stop advancing once the visitor picks a step,
 * and stay on the first step for reduced motion.
 */
import { useState, type ReactNode } from 'react';
import { useLiveTick } from '../../lib/motion';
import { Icon, type IconName } from './Icon';

/* Scenario player: numbered steps that play like a short story ------------------- */
export function ScenarioPlayer({ steps, labels }: { steps: string[]; labels?: string[] }) {
  const [ref, tick] = useLiveTick<HTMLDivElement>(3400);
  const [picked, setPicked] = useState<number | null>(null);
  const active = picked ?? tick % steps.length;
  return (
    <div className="sp" ref={ref}>
      <ol className="sp__steps">
        {steps.map((s, i) => (
          <li key={i}>
            <button
              type="button"
              className={`sp__step${i === active ? ' is-on' : ''}${i < active ? ' is-past' : ''}`}
              aria-pressed={i === active}
              onClick={() => setPicked(i)}
            >
              <span className="sp__n">{labels?.[i] ?? String(i + 1).padStart(2, '0')}</span>
              <span className="sp__bar" aria-hidden="true">
                <span key={`${active}-${picked}`} className={i === active && picked === null ? 'is-running' : undefined} />
              </span>
            </button>
          </li>
        ))}
      </ol>
      <p key={active} className="sp__text" aria-live="polite">
        {steps[active]}
      </p>
    </div>
  );
}

/* Feature spotlight: capabilities cycle beside a live product visual ---------------- */
export function FeatureSpotlight({
  items,
  visual,
  icon,
}: {
  items: { title: string; body: string }[];
  visual: ReactNode;
  icon: IconName;
}) {
  const [ref, tick] = useLiveTick<HTMLDivElement>(3800);
  const [picked, setPicked] = useState<number | null>(null);
  const active = picked ?? tick % items.length;
  const shown = active;
  return (
    <div className="fs" ref={ref}>
      <ul className="fs__list">
        {items.map((it, i) => (
          <li key={it.title}>
            <button
              type="button"
              className={`fs__item${i === active ? ' is-on' : ''}`}
              aria-expanded={i === active}
              onClick={() => setPicked(i)}
            >
              <span className="fs__title">
                <span className="fs__ico" aria-hidden="true">
                  <Icon name={icon} size={16} />
                </span>
                {it.title}
              </span>
              <span className="fs__body" hidden={i !== active}>
                {it.body}
              </span>
              <span className="fs__bar" aria-hidden="true">
                <span key={`${active}-${picked}`} className={i === active && picked === null ? 'is-running' : undefined} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="fs__stage">
        <span key={shown} className="fs__cap" aria-hidden="true">
          <Icon name="eye" size={14} /> {items[shown].title}
        </span>
        {visual}
      </div>
    </div>
  );
}
