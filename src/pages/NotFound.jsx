import { Link } from 'react-router-dom';
export default function NotFound() {
  return <div className="page-container not-found"><span className="eyebrow muted">404 · PAGE NOT FOUND</span><h1>Well, this is<br/><em>unexpected.</em></h1><p>We couldn't find the page you're looking for.</p><Link to="/" className="button button-dark">Back to the store</Link></div>;
}