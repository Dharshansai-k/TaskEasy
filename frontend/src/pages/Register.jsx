import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import { getErrorMessage } from '../services/api.js';

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function submit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(form);
      navigate('/', { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <Link to="/register" className="auth-brand"><span className="brand-mark">T</span>taskflow</Link>
        <div className="auth-message">
          <span className="eyebrow">YOUR SPACE TO GET THINGS DONE</span>
          <h1>Start with one<br />small step.</h1>
          <p>Build a simple rhythm for your work. Your tasks, priorities, and progress all in one place.</p>
          <div className="auth-proof"><CheckCircle2 size={17} /> Set up your workspace in seconds.</div>
        </div>
        <div className="auth-panel-footer">Less scattered. More done.</div>
      </section>
      <section className="auth-form-panel">
        <div className="auth-form-wrap">
          <span className="eyebrow">LET'S GET STARTED</span>
          <h2>Create your account</h2>
          <p className="auth-subtitle">A clearer day is just around the corner.</p>
          <form onSubmit={submit} className="auth-form">
            {error && <div className="form-error" role="alert">{error}</div>}
            <label className="form-label">Your name
              <input autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Alex Morgan" maxLength="80" required />
            </label>
            <label className="form-label">Email address
              <input type="email" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" required />
            </label>
            <label className="form-label">Password
              <input type="password" autoComplete="new-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="At least 8 characters" minLength="8" maxLength="72" required />
            </label>
            <button type="submit" className="button button-primary auth-submit" disabled={submitting}>{submitting ? 'Creating account...' : 'Create account'} <ArrowRight size={17} /></button>
          </form>
          <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
      </section>
    </main>
  );
}
