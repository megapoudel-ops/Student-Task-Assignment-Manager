import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function PublicLayout() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const nav = useNavigate();
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2 font-bold text-indigo-600">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white">S</span>
            StudyPro
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <Link to="/">Home</Link>
            <a href="#features">Features</a>
            <a href="#how">How It Works</a>
            <a href="#about">About</a>
            {user ? <button onClick={() => nav('/dashboard')} className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Dashboard</button> : <>
              <Link to="/login" className="text-slate-700">Login</Link>
              <Link to="/register" className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Get Started</Link>
            </>}
          </nav>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="menu"><Menu /></button>
        </div>
        {open && (
          <div className="border-t border-slate-200 px-4 py-3 md:hidden">
            <div className="flex flex-col gap-3">
              <Link to="/" onClick={() => setOpen(false)}>Home</Link>
              <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
              <Link to="/register" onClick={() => setOpen(false)}>Get Started</Link>
            </div>
          </div>
        )}
      </header>
      <main><Outlet /></main>
      <footer className="border-t border-slate-200 bg-slate-50 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} StudyPro. All rights reserved.
      </footer>
    </div>
  );
}
