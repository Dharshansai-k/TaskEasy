import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="brand-mark">T</div>
      <span className="eyebrow">404 — PAGE NOT FOUND</span>
      <h1>This page wandered off.</h1>
      <p>Let's get you back to somewhere useful.</p>
      <Link to="/" className="button button-primary">Back to TaskEasy</Link>
    </main>
  );
}
