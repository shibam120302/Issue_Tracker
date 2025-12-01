import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="h-7 w-7 rounded-lg bg-indigo-500/80 flex items-center justify-center text-xs font-bold">
              IT
            </span>
            <span className="font-semibold tracking-tight">Issue Tracker</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `hover:text-slate-50 transition ${
                  isActive ? 'text-slate-50' : 'text-slate-400'
                }`
              }
            >
              Dashboard
            </NavLink>
            {user && (
              <button
                onClick={logout}
                className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-700"
              >
                Logout
              </button>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-6">{children}</div>
      </main>
      <footer className="border-t border-slate-800 text-xs text-slate-500 py-3 px-4 text-center">
        Simple Issue Tracker · React · Tailwind · Node · MongoDB
      </footer>
    </div>
  );
}


