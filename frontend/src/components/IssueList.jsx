import React from 'react';
import { Link } from 'react-router-dom';

const statusColors = {
  Open: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50',
  'In Progress': 'bg-amber-500/20 text-amber-300 border-amber-500/50',
  Resolved: 'bg-sky-500/20 text-sky-300 border-sky-500/50',
  Closed: 'bg-slate-700/70 text-slate-200 border-slate-500/60'
};

const priorityColors = {
  Low: 'bg-slate-700/70 text-slate-200',
  Medium: 'bg-indigo-500/20 text-indigo-300',
  High: 'bg-rose-500/20 text-rose-300',
  Critical: 'bg-red-600 text-red-50'
};

export default function IssueList({ issues }) {
  if (!issues.length) {
    return (
      <div className="border border-dashed border-slate-700 rounded-xl py-16 text-center text-sm text-slate-400">
        No issues found. Create your first issue to get started.
      </div>
    );
  }

  return (
    <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/60">
      <div className="hidden md:grid grid-cols-[3fr,1.3fr,1.3fr,1.5fr,1.5fr] px-4 py-2 text-xs text-slate-400 bg-slate-900/70 border-b border-slate-800">
        <div>Title</div>
        <div>Status</div>
        <div>Priority</div>
        <div>Assignee</div>
        <div>Updated</div>
      </div>
      <ul className="divide-y divide-slate-800">
        {issues.map((issue) => (
          <li key={issue._id} className="hover:bg-slate-900/50 transition">
            <Link
              to={`/issues/${issue._id}`}
              className="block px-4 py-3 text-sm md:grid md:grid-cols-[3fr,1.3fr,1.3fr,1.5fr,1.5fr] gap-3"
            >
              <div>
                <div className="font-medium text-slate-50">{issue.title}</div>
                <div className="mt-1 text-xs text-slate-400 line-clamp-2">
                  {issue.description}
                </div>
              </div>
              <div className="mt-2 md:mt-0">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${statusColors[issue.status]}`}
                >
                  {issue.status}
                </span>
              </div>
              <div className="mt-2 md:mt-0">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${priorityColors[issue.priority]}`}
                >
                  {issue.priority}
                </span>
              </div>
              <div className="mt-2 md:mt-0 text-xs text-slate-300">
                {issue.assignee ? issue.assignee.name : <span className="text-slate-500">Unassigned</span>}
              </div>
              <div className="mt-2 md:mt-0 text-xs text-slate-400">
                {new Date(issue.updatedAt || issue.createdAt).toLocaleString()}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}


