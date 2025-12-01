import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import IssueForm from '../components/IssueForm';

const statusOptions = ['Open', 'In Progress', 'Resolved', 'Closed'];

export default function IssueDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [comment, setComment] = useState('');
  const [savingStatus, setSavingStatus] = useState(false);
  const [savingComment, setSavingComment] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(`/api/issues/${id}`);
      setIssue(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load issue');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const changeStatus = async (status) => {
    setSavingStatus(true);
    setError('');
    try {
      const res = await axios.patch(`/api/issues/${id}/status`, { status });
      setIssue(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    } finally {
      setSavingStatus(false);
    }
  };

  const addComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSavingComment(true);
    setError('');
    try {
      const res = await axios.post(`/api/issues/${id}/comments`, { message: comment });
      setIssue(res.data);
      setComment('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add comment');
    } finally {
      setSavingComment(false);
    }
  };

  const handleUpdated = (updated) => {
    setIssue(updated);
    setEditMode(false);
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this issue?')) return;
    try {
      await axios.delete(`/api/issues/${id}`);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete issue');
    }
  };

  if (loading) {
    return <div className="text-sm text-slate-400">Loading issue…</div>;
  }

  if (!issue) {
    return <div className="text-sm text-slate-400">Issue not found.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="mb-2 text-xs text-slate-400 hover:text-slate-200"
          >
            ← Back to list
          </button>
          <h2 className="text-lg font-semibold tracking-tight text-slate-50">
            {issue.title}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Opened by {issue.reporter?.name || 'Unknown'} on{' '}
            {new Date(issue.createdAt).toLocaleString()}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setEditMode((v) => !v)}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium hover:bg-slate-800"
          >
            {editMode ? 'Cancel edit' : 'Edit'}
          </button>
          <button
            onClick={handleDelete}
            className="rounded-lg border border-rose-700/70 bg-rose-950/80 px-3 py-1.5 text-xs font-medium text-rose-100 hover:bg-rose-900"
          >
            Delete
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-700 bg-rose-950/70 px-3 py-2 text-xs text-rose-100">
          {error}
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-4 items-start">
        <div className="md:col-span-2 space-y-4">
          <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <h3 className="text-sm font-semibold text-slate-100 mb-2">
              Description
            </h3>
            <p className="text-sm text-slate-200 whitespace-pre-wrap">
              {issue.description || <span className="text-slate-500">No description.</span>}
            </p>
          </section>

          <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <h3 className="text-sm font-semibold text-slate-100 mb-3">
              Activity
            </h3>
            <ul className="space-y-3 text-xs">
              {issue.activity
                .slice()
                .reverse()
                .map((entry, idx) => (
                  <li
                    key={idx}
                    className="flex justify-between gap-3 border-b border-slate-800/60 pb-2 last:border-0 last:pb-0"
                  >
                    <div>
                      <div className="text-slate-100">{entry.message}</div>
                      <div className="mt-0.5 text-[11px] text-slate-500">
                        {entry.author?.name || 'System'} ·{' '}
                        {new Date(entry.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <span className="self-start rounded-full bg-slate-800 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-300">
                      {entry.type}
                    </span>
                  </li>
                ))}
            </ul>
          </section>

          <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <h3 className="text-sm font-semibold text-slate-100 mb-2">
              Add comment
            </h3>
            <form onSubmit={addComment} className="space-y-2">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                placeholder="Share an update, ask a question, etc."
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={savingComment}
                  className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-900 hover:bg-white disabled:opacity-60"
                >
                  {savingComment ? 'Posting…' : 'Post comment'}
                </button>
              </div>
            </form>
          </section>
        </div>

        <div className="space-y-4">
          <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2 text-xs">
            <h3 className="text-sm font-semibold text-slate-100 mb-2">Meta</h3>
            <Row label="Status">
              <select
                value={issue.status}
                onChange={(e) => changeStatus(e.target.value)}
                disabled={savingStatus}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1"
              >
                {statusOptions.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Row>
            <Row label="Priority">{issue.priority}</Row>
            <Row label="Assignee">
              {issue.assignee ? issue.assignee.name : 'Unassigned'}
            </Row>
            <Row label="Estimate">
              {issue.estimateHours ? `${issue.estimateHours} h` : '–'}
            </Row>
            <Row label="Time spent">
              {issue.spentHours ? `${issue.spentHours} h` : '–'}
            </Row>
          </section>

          {editMode && (
            <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <h3 className="text-sm font-semibold text-slate-100 mb-2">
                Edit issue
              </h3>
              <IssueForm initial={issue} onSaved={handleUpdated} />
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div className="flex justify-between gap-3 py-1.5">
      <div className="text-slate-400">{label}</div>
      <div className="text-slate-100 text-right">{children}</div>
    </div>
  );
}


