import { LayoutDashboard, ListChecks, Plus, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/tasks', label: 'All tasks', icon: ListChecks }
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">T</div>
          <span>taskflow</span>
          <button className="icon-button sidebar-close" aria-label="Close menu" onClick={onClose}>
            <X size={19} />
          </button>
        </div>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="sidebar-nav">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={18} strokeWidth={1.9} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="tip-card">
            <div className="tip-icon">✦</div>
            <strong>Small steps add up</strong>
            <p>Keep moving forward, one task at a time.</p>
          </div>
          <NavLink to="/tasks/new" className="sidebar-create" onClick={onClose}>
            <Plus size={18} /> Create a task
          </NavLink>
        </div>
      </aside>
    </>
  );
}
