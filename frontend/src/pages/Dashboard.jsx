import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import IssueFilters from '../components/IssueFilters';
import IssueList from '../components/IssueList';
import IssueForm from '../components/IssueForm';

export default function Dashboard() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: ''
  });
  const [showCreate, setShowCreate] = useState(false);

  const loadIssues = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.search) params.search = filters.search;
      const res = await axios.get('/api/issues', { params });
      setIssues(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load issues');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIssues();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.status, filters.priority, filters.search]);

  const stats = useMemo(() => {
    const total = issues.length;
    const open = issues.filter((i) => i.status === 'Open').length;
    const inProgress = issues.filter((i) => i.status === 'In Progress').length;
    const resolved = issues.filter((i) => i.status === 'Resolved').length;
    const closed = issues.filter((i) => i.status === 'Closed').length;
    return { total, open, inProgress, resolved, closed };
  }, [issues]);

  const handleCreated = (issue) => {
    setShowCreate(false);
    setIssues((prev) => [issue, ...prev]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-50">
            Issues
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Track, assign and resolve issues across your projects.
          </p>
        </div>
        <button
          onClick={() => setShowCreate((s) => !s)}
          className="inline-flex items-center rounded-lg bg-indigo-500 px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-400"
        >
          {showCreate ? 'Close form' : 'New issue'}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-xs">
        <StatCard label="Total" value={stats.total} />
        <StatCard label="Open" value={stats.open} accent="emerald" />
        <StatCard label="In Progress" value={stats.inProgress} accent="amber" />
        <StatCard label="Resolved" value={stats.resolved} accent="sky" />
        <StatCard label="Closed" value={stats.closed} accent="slate" />
      </div>

      <IssueFilters filters={filters} onChange={setFilters} />

      {showCreate && (
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <h3 className="text-sm font-semibold text-slate-100 mb-3">Create new issue</h3>
          <IssueForm onSaved={handleCreated} />
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-rose-700 bg-rose-950/70 px-3 py-2 text-xs text-rose-100">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-6 text-sm text-slate-400">Loading issues…</div>
      ) : (
        <div className="mt-4">
          <IssueList issues={issues} />
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, accent }) {
  const ring =
    accent === 'emerald'
      ? 'ring-emerald-500/40'
      : accent === 'amber'
      ? 'ring-amber-500/40'
      : accent === 'sky'
      ? 'ring-sky-500/40'
      : accent === 'slate'
      ? 'ring-slate-500/40'
      : 'ring-indigo-500/40';

  return (
    <div className={`rounded-xl border border-slate-800 bg-slate-900/70 p-3 ring-1 ${ring}`}>
      <div className="text-[11px] text-slate-400 uppercase tracking-wide">
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold text-slate-50">{value}</div>
    </div>
  );
}


