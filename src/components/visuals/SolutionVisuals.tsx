/** Live illustrations for audience pages. All data is fictional sample data. */
import { Icon } from '../ui/Icon';
import { StatusBadge, type Status } from '../ui/primitives';
import { AppHeader, VisualNote } from './AppChrome';
import { useLiveTick } from '../../lib/motion';

/* Hospitals & health systems: leadership view ----------------------------------- */
const depts = ['Medicine', 'Surgery', 'Emergency', 'Pediatrics', 'Radiology'];
const openBase = [6, 9, 4, 7, 3];
const spark = [14, 13, 15, 12, 11, 12, 10, 9, 10, 8, 8, 7];

export function LeadersDashboard() {
  const [ref, tick] = useLiveTick<HTMLDivElement>(1600);
  const phase = tick % 10;
  const open = openBase.map((v, i) => Math.max(1, v - Math.floor((phase + i) / 3)));
  const ack = 78 + Math.min(phase, 8) * 2;
  const train = 61 + Math.min(phase, 8) * 3;
  const inProg = 14 - Math.floor(Math.min(phase, 8) / 2);
  const max = 10;
  const pts = spark.map((v, i) => `${(i / (spark.length - 1)) * 100},${40 - (v / 16) * 36}`).join(' ');
  return (
    <div className="sv" ref={ref}>
      <figure
        className="surface sv-dash"
        role="img"
        aria-label="Illustrative leadership dashboard with sample data: appointments in progress, policy acknowledgement and orientation completion, open items by department, and days in review trending down."
      >
        <AppHeader module="HapiCare" view="Leadership view" tabs={['All facilities', 'This month']} />
        <div className="sv-dash__body">
          <div className="sv-kpis">
            <div>
              <span>Appointments in progress</span>
              <b key={inProg} className="mv-pop">
                {inProg}
              </b>
            </div>
            <div>
              <span>Policy v3 acknowledged</span>
              <b key={ack} className="mv-pop">
                {ack}%
              </b>
            </div>
            <div>
              <span>Orientation complete</span>
              <b key={train} className="mv-pop">
                {train}%
              </b>
            </div>
          </div>
          <div className="sv-dash__grid">
            <div className="sv-panel">
              <p className="sv-panel__h">Open items by department</p>
              <ul className="sv-hbars">
                {depts.map((d, i) => (
                  <li key={d}>
                    <span>{d}</span>
                    <span className="sv-hbars__track">
                      <span style={{ width: `${(open[i] / max) * 100}%` }} />
                    </span>
                    <b>{open[i]}</b>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sv-panel">
              <p className="sv-panel__h">Average days in review</p>
              <svg viewBox="0 0 100 44" className="sv-spark" preserveAspectRatio="none" aria-hidden="true">
                <polyline points={`0,44 ${pts} 100,44`} className="sv-spark__area" />
                <polyline points={pts} className="sv-spark__line" pathLength={1} />
              </svg>
              <p className="sv-spark__cap">
                <Icon name="arrowRight" size={13} /> Trending down
              </p>
            </div>
          </div>
        </div>
      </figure>
      <VisualNote>Illustration · fictional sample data</VisualNote>
    </div>
  );
}

/* Provider management organizations: roster across facilities ----------------------- */
const facilities = ['North', 'Central', 'Riverside', 'Lakeview'];
const providers = ['A. Morgan, MD', 'P. Raman, MD', 'J. Osei, DO', 'K. Larsen, NP', 'M. Silva, CRNA'];
type Cell = 0 | 1 | 2 | 3; // 0 n/a, 1 in progress, 2 expiring, 3 current
const rosterBase: Cell[][] = [
  [3, 3, 1, 0],
  [3, 2, 3, 3],
  [1, 3, 0, 3],
  [3, 0, 3, 2],
  [0, 1, 3, 3],
];
const rosterSteps: [number, number, Cell, string][] = [
  [0, 2, 3, 'A. Morgan cleared at Riverside'],
  [1, 1, 3, 'P. Raman renewal filed'],
  [2, 0, 3, 'J. Osei cleared at North'],
  [3, 3, 3, 'K. Larsen renewal filed'],
  [4, 1, 3, 'M. Silva cleared at Central'],
];
const cellStatus: Record<Cell, { st: Status; t: string }> = {
  0: { st: 'waiting', t: '—' },
  1: { st: 'active', t: 'In progress' },
  2: { st: 'attention', t: 'Expiring' },
  3: { st: 'done', t: 'Current' },
};

export function RosterVisual() {
  const [ref, tick] = useLiveTick<HTMLDivElement>(1700);
  const phase = tick % (rosterSteps.length + 2);
  const grid = rosterBase.map((r) => [...r]);
  let hot: [number, number] | null = null;
  let toast: string | null = null;
  for (let i = 0; i < Math.min(phase, rosterSteps.length); i++) {
    const [r, c, v, msg] = rosterSteps[i];
    grid[r][c] = v;
    if (i === phase - 1) {
      hot = [r, c];
      toast = msg;
    }
  }
  const expiring = grid.flat().filter((v) => v === 2).length;
  return (
    <div className="sv" ref={ref}>
      <figure
        className="surface sv-roster mv"
        role="img"
        aria-label="Illustrative provider roster with sample data: five fictional providers across four facilities, with credential status per facility updating to current."
      >
        <AppHeader module="CAPSmart" view="Provider roster" tabs={['4 facilities']} />
        <div className="sv-roster__body">
          <p className={`sv-roster__alert${expiring ? '' : ' is-clear'}`}>
            <Icon name={expiring ? 'alert' : 'check'} size={14} />
            <span key={expiring} className="mv-pop">
              {expiring ? `${expiring} credentials expiring in 60 days` : 'No expiring credentials'}
            </span>
          </p>
          <div className="sv-roster__scroll">
            <table>
              <thead>
                <tr>
                  <th>Provider</th>
                  {facilities.map((f) => (
                    <th key={f}>{f}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {providers.map((p, r) => (
                  <tr key={p}>
                    <th>{p}</th>
                    {facilities.map((f, c) => {
                      const v = grid[r][c];
                      const isHot = hot && hot[0] === r && hot[1] === c;
                      return (
                        <td key={f} className={isHot ? 'is-hot' : undefined}>
                          {v === 0 ? (
                            <span className="sv-na">—</span>
                          ) : (
                            <span key={v} className="mv-pop">
                              <StatusBadge status={cellStatus[v].st}>{cellStatus[v].t}</StatusBadge>
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {toast && (
          <span key={tick} className="mv-toast" aria-hidden="true">
            <Icon name="check" size={13} />
            {toast}
          </span>
        )}
      </figure>
      <VisualNote>Illustration · fictional sample data</VisualNote>
    </div>
  );
}
