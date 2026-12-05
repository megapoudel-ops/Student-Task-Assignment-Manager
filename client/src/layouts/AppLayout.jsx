import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, CheckSquare, Calendar, BarChart3, User, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tasks', label: 'Tasks', icon: CheckSquare },
  { to: '/calendar', label: 'Calendar', icon: Calendar },
  { to: '/progress', label: 'Progress', icon: BarChart3 },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [open, setOpen] = useState(false);
  const doLogout = () => { logout(); nav('/'); };

  const Sidebar = () => (
    <aside className="flex h-full flex-col gap-2 p-4">
      <div className="mb-4 flex items-center gap-2 px-2 font-bold text-indigo-600">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white">S</span> StudyPro
      </div>
      {items.map(it => {
        const Icon = it.icon;
        const active = loc.pathname === it.to;
        return (
          <Link key={it.to} to={it.to} onClick={() => setOpen(false)}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${active ? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-slate-600 hover:bg-slate-100'}`}>
            <Icon size={18} /> {it.label}
          </Link>
        );
      })}
      <button onClick={doLogout} className="mt-auto flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100">
        <LogOut size={18} /> Logout
      </button>
    </aside>
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className="hidden w-60 border-r border-slate-200 bg-white md:block"><Sidebar /></div>
      {open && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="w-64 bg-white shadow-xl"><Sidebar /></div>
          <div className="flex-1 bg-black/30" onClick={() => setOpen(false)} />
        </div>
      )}
      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:px-6">
          <button className="md:hidden" onClick={() => setOpen(true)} aria-label="menu"><Menu /></button>
          <h1 className="text-lg font-semibold">{items.find(i => i.to === loc.pathname)?.label || 'StudyPro'}</h1>
          <div className="text-sm text-slate-600">{user?.name}</div>
        </header>
        <main className="p-4 md:p-6"><Outlet /></main>
      </div>
    </div>
  );
}
