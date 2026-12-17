import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import { getErrorMessage } from '../services/api.js';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function submit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(form);
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <Link to="/login" className="auth-brand"><span className="brand-mark">T</span>taskflow</Link>
        <div className="auth-message">
          <span className="eyebrow">A LITTLE MORE FOCUS</span>
          <h1>Make room for<br />great work.</h1>
          <p>One calm place to organize your tasks, find your focus, and make progress that feels good.</p>
          <div className="auth-proof"><CheckCircle2 size={17} /> Your next clear day starts here.</div>
        </div>
        <div className="auth-panel-footer">Less scattered. More done.</div>
      </section>
      <section className="auth-form-panel">
        <div className="auth-form-wrap">
          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to TaskFlow</h2>
          <p className="auth-subtitle">Pick up right where you left off.</p>
          <form onSubmit={submit} className="auth-form">
            {error && <div className="form-error" role="alert">{error}</div>}
            <label className="form-label">Email address
              <input type="email" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" required />
            </label>
            <label className="form-label">Password
              <input type="password" autoComplete="current-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Enter your password" required />
            </label>
            <button type="submit" className="button button-primary auth-submit" disabled={submitting}>{submitting ? 'Signing in...' : 'Sign in'} <ArrowRight size={17} /></button>
          </form>
          <p className="auth-switch">New to TaskFlow? <Link to="/register">Create an account</Link></p>
        </div>
      </section>
    </main>
  );
}
