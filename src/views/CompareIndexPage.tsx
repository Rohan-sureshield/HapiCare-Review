/**
 * Single comparison page: everything HapiCare offers, with competitors added or swapped from a dropdown.
 * Selection is kept in the URL (?vs=medallion,qgenda) so a comparison can be shared.
 */
import { Fragment } from 'react';
import { Link, useNavigate, useSearchParam } from '../lib/router';
import { Icon } from '../components/ui/Icon';
import { ButtonLink, CtaPanel } from '../components/ui/primitives';
import { Mark } from '../components/layout/Logo';
import { competitors, type Competitor } from '../data/competitors';
import { featureGroups, vendorOffers } from '../data/compare';

const MAX = 3;
const idOf = (c: Competitor) => c.slug.replace('hapicare-vs-', '');
const byId = (id: string) => competitors.find((c) => idOf(c) === id);

function fmt(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export function CompareIndexPage() {
  const navigate = useNavigate();
  const param = useSearchParam('vs');
  const selected = (param ? param.split(',') : ['medallion']).map(byId).filter((c): c is Competitor => !!c).slice(0, MAX);
  const chosen = selected.length ? selected : [competitors[0]];

  const setSel = (list: Competitor[]) =>
    navigate(`/compare?vs=${list.map(idOf).join(',')}`, { replace: true, keepScroll: true });
  const swap = (i: number, id: string) => {
    const c = byId(id);
    if (!c) return;
    const next = [...chosen];
    next[i] = c;
    setSel(next.filter((x, j) => next.findIndex((y) => y.slug === x.slug) === j));
  };
  const add = (id: string) => {
    const c = byId(id);
    if (c && chosen.length < MAX) setSel([...chosen, c]);
  };
  const remove = (i: number) => setSel(chosen.filter((_, j) => j !== i));
  const available = competitors.filter((c) => !chosen.some((x) => x.slug === c.slug));

  return (
    <>
      <header className="cmp-hero">
        <div className="container cmp-hero__inner">
          <div>
            <p className="kicker">Compare</p>
            <h1>HapiCare, side by side.</h1>
            <p className="lead">Everything HapiCare offers, next to what each vendor states in its own public materials.</p>
          </div>
          <div className="cmp-hero__cta">
            <ButtonLink to="/request-demo" icon="arrowRight">
              Request a demo
            </ButtonLink>
            <span>See it on your own workflow</span>
          </div>
        </div>
      </header>

      <section className="section section--tight cmp" aria-labelledby="cmp-table-title">
        <div className="container">
          <h2 id="cmp-table-title" className="visually-hidden">
            Feature comparison
          </h2>

          <div className="cmp-bar">
            <span className="cmp-bar__label">Comparing with</span>
            <ul className="cmp-bar__chips">
              {chosen.map((c, i) => (
                <li key={c.slug}>
                  {c.name}
                  {chosen.length > 1 && (
                    <button type="button" onClick={() => remove(i)} aria-label={`Remove ${c.name}`}>
                      <Icon name="close" size={14} />
                    </button>
                  )}
                </li>
              ))}
            </ul>
            {chosen.length < MAX && (
              <label className="cmp-add">
                <Icon name="layers" size={16} />
                <span className="visually-hidden">Add a vendor to compare</span>
                <select
                  id="cmp-add"
                  value=""
                  onChange={(e) => {
                    add(e.target.value);
                    e.target.value = '';
                  }}
                >
                  <option value="" disabled>
                    + Add a vendor
                  </option>
                  {available.map((c) => (
                    <option key={c.slug} value={idOf(c)}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <Icon name="chevronDown" size={16} />
              </label>
            )}
          </div>

          <div className="cmp-table" role="region" aria-label="Comparison table" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col" className="cmp-table__feat">
                    What HapiCare offers
                  </th>
                  <th scope="col" className="cmp-table__hc">
                    <span className="cmp-hc">
                      <Mark size={22} /> HapiCare
                    </span>
                  </th>
                  {chosen.map((c, i) => (
                    <th scope="col" key={`${i}-${c.slug}`} className="cmp-table__vendor">
                      <label className="cmp-swap">
                        <span className="visually-hidden">Vendor in column {i + 2}</span>
                        <select id={`cmp-col-${i}`} value={idOf(c)} onChange={(e) => swap(i, e.target.value)}>
                          {[c, ...available].map((o) => (
                            <option key={o.slug} value={idOf(o)}>
                              {o.name}
                            </option>
                          ))}
                        </select>
                        <Icon name="chevronDown" size={16} />
                      </label>
                      <span className="cmp-vendor__line">{c.oneLiner}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {featureGroups.map((g) => (
                  <Fragment key={g.name}>
                    <tr className="cmp-group">
                      <th scope="colgroup" colSpan={2 + chosen.length}>
                        {g.name}
                      </th>
                    </tr>
                    {g.features.map((f, r) => (
                      <tr key={f.id}>
                        <th scope="row" className="cmp-table__feat">
                          {f.label}
                        </th>
                        <td className="cmp-table__hc">
                          <span className="cmp-yes cmp-yes--hc">
                            <Icon name="check" size={15} />
                            <span className="cmp-hc-label">{f.hc}</span>
                          </span>
                        </td>
                        {chosen.map((c, i) => {
                          const o = vendorOffers[c.slug]?.offers[f.id];
                          return (
                            <td key={`${i}-${c.slug}`} className="cmp-cell" style={{ ['--r' as string]: r }}>
                              {o ? (
                                <span className="cmp-yes">
                                  <Icon name="check" size={15} />
                                  {o.note ?? 'Stated'}
                                </span>
                              ) : (
                                <span className="cmp-no">
                                  <Icon name="close" size={14} />
                                  Not confirmed
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </Fragment>
                ))}
                <tr className="cmp-group">
                  <th scope="colgroup" colSpan={2 + chosen.length}>
                    Also offered by the vendor
                  </th>
                </tr>
                <tr className="cmp-extras">
                  <th scope="row" className="cmp-table__feat">
                    Stated in their materials, outside HapiCare’s list
                  </th>
                  <td className="cmp-table__hc">
                    <span className="cmp-muted">—</span>
                  </td>
                  {chosen.map((c, i) => (
                    <td key={`${i}-${c.slug}`} className="cmp-cell">
                      <ul className="cmp-extra-list">
                        {(vendorOffers[c.slug]?.extras ?? []).map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr className="cmp-sources">
                  <th scope="row" className="cmp-table__feat">
                    Sources
                  </th>
                  <td className="cmp-table__hc">
                    <Link to="/platform">HapiCare platform</Link>
                  </td>
                  {chosen.map((c, i) => (
                    <td key={`${i}-${c.slug}`}>
                      {c.sources.map((s) => (
                        <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">
                          {s.label.split(' — ')[0]} <Icon name="arrowUpRight" size={13} />
                        </a>
                      ))}
                      <span className="cmp-date">Reviewed {fmt(c.lastReviewed)}</span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="cmp-legend">
            <span className="cmp-yes">
              <Icon name="check" size={15} /> Stated in public materials
            </span>
            <span className="cmp-no">
              <Icon name="close" size={14} /> Not confirmed in reviewed materials. This does not mean the vendor lacks it.
            </span>
          </div>
          <p className="footnote">
            Competitor names are trademarks of their owners and are used for comparison only. Vendors change their products;
            check their current materials. Spotted something out of date? Tell us through the demo form.
          </p>
        </div>
      </section>

      <CtaPanel
        title="Comparing vendors? See HapiCare on your own scenarios."
        body="Bring an application type, a policy and a course you manage today. We will walk through them in HapiCare."
      />
    </>
  );
}
