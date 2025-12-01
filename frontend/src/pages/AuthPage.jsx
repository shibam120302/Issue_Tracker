import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (mode === 'signup') {
        await axios.post('/api/auth/signup', { name, email, password });
      }
      const res = await axios.post('/api/auth/login', { email, password });
      login(res.data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-lg font-semibold tracking-tight">Issue Tracker</h1>
            <p className="text-xs text-slate-400 mt-1">
              {mode === 'login' ? 'Welcome back. Sign in to continue.' : 'Create a new workspace account.'}
            </p>
          </div>
          <div className="h-8 w-8 rounded-xl bg-indigo-500/80 flex items-center justify-center text-[11px] font-bold">
            IT
          </div>
        </div>
        <div className="flex text-xs mb-4 bg-slate-900 rounded-lg p-0.5">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 rounded-md py-1.5 font-medium ${
              mode === 'login' ? 'bg-slate-800 text-slate-100' : 'text-slate-400'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`flex-1 rounded-md py-1.5 font-medium ${
              mode === 'signup' ? 'bg-slate-800 text-slate-100' : 'text-slate-400'
            }`}
          >
            Sign up
          </button>
        </div>
        {error && (
          <div className="mb-3 rounded-lg border border-rose-700 bg-rose-950/70 px-3 py-2 text-xs text-rose-100">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full inline-flex justify-center rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-400 disabled:opacity-60"
          >
            {loading ? 'Please wait…' : mode === 'login' ? 'Continue' : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  );
}


