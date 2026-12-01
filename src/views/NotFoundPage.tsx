import { Link } from '../lib/router';
import { ButtonLink } from '../components/ui/primitives';

export function NotFoundPage() {
  return (
    <section className="section notfound">
      <div className="container container--narrow">
        <p className="kicker">404</p>
        <h1>We couldn’t find that page.</h1>
        <p className="lead">It may have moved, or the link may be mistyped. These might help:</p>
        <ul className="notfound__links">
          <li>
            <Link to="/platform">The HapiCare platform</Link>
          </li>
          <li>
            <Link to="/resources/faqs">Frequently asked questions</Link>
          </li>
          <li>
            <Link to="/integrations">Integrations</Link>
          </li>
        </ul>
        <ButtonLink to="/" variant="secondary">
          Back to home
        </ButtonLink>
      </div>
    </section>
  );
}
