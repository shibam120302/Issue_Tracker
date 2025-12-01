import React from 'react';

export default function IssueFilters({ filters, onChange }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...filters, [name]: value });
  };

  return (
    <div className="flex flex-col md:flex-row gap-3 md:items-end">
      <div className="flex-1">
        <label className="block text-xs font-medium text-slate-400 mb-1">
          Search
        </label>
        <input
          type="text"
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Search by title..."
          className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1">
          Status
        </label>
        <select
          name="status"
          value={filters.status}
          onChange={handleChange}
          className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm"
        >
          <option value="">All</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Resolved</option>
          <option>Closed</option>
        </select>
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1">
          Priority
        </label>
        <select
          name="priority"
          value={filters.priority}
          onChange={handleChange}
          className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm"
        >
          <option value="">All</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>
      </div>
    </div>
  );
}


