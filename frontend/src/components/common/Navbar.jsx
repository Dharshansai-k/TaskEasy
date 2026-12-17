import { Bell, LogOut, Menu, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';

export default function Navbar({ onMenu }) {
  const { user, logout } = useAuth();
  const initials = user?.name?.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase();

  return (
    <header className="topbar">
      <button className="icon-button menu-button" aria-label="Open menu" onClick={onMenu}><Menu size={21} /></button>
      <div className="topbar-date">{new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}</div>
      <div className="topbar-actions">
        <Link to="/tasks/new" className="button button-primary topbar-create"><Plus size={17} /> New task</Link>
        <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /></button>
        <div className="avatar" title={user?.name}>{initials || 'U'}</div>
        <button className="icon-button logout-button" aria-label="Sign out" onClick={logout}><LogOut size={18} /></button>
      </div>
    </header>
  );
}
