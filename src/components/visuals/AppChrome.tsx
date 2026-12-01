/**
 * Shared chrome for HapiCare product illustrations.
 * Deliberately different from the IntegrityShield preview: no window "traffic-light" dots and no
 * in-frame "sample data" pill. Each illustration gets an app header with the HapiCare dot mark,
 * and the sample-data disclosure sits in a caption under the visual.
 */
import type { ReactNode } from 'react';

/** Small dot mark echoing the HapiCare logo (teal corner nodes, deep-teal cross nodes). */
export function DotMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" className="dotmark">
      <circle cx="4" cy="4" r="3" className="dotmark__a" />
      <circle cx="16" cy="4" r="3" className="dotmark__a" />
      <circle cx="4" cy="16" r="3" className="dotmark__a" />
      <circle cx="16" cy="16" r="3" className="dotmark__a" />
      <circle cx="10" cy="3.2" r="2.2" className="dotmark__b" />
      <circle cx="10" cy="16.8" r="2.2" className="dotmark__b" />
      <circle cx="3.2" cy="10" r="2.2" className="dotmark__b" />
      <circle cx="16.8" cy="10" r="2.2" className="dotmark__b" />
    </svg>
  );
}

export function AppHeader({ module, view, tabs }: { module: string; view: string; tabs?: string[] }) {
  return (
    <div className="app-head">
      <span className="app-head__brand">
        <DotMark />
        <span className="app-head__mod">{module}</span>
        <span className="app-head__sep" aria-hidden="true">
          /
        </span>
        <span className="app-head__view">{view}</span>
      </span>
      {tabs && (
        <span className="app-head__tabs" aria-hidden="true">
          {tabs.map((t, i) => (
            <span key={t} className={i === 0 ? 'is-on' : undefined}>
              {t}
            </span>
          ))}
        </span>
      )}
    </div>
  );
}

export function VisualNote({ children = 'Illustration · fictional provider and sample data' }: { children?: ReactNode }) {
  return <p className="visual-note">{children}</p>;
}
