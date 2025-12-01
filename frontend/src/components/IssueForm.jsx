import React, { useEffect, useState } from "react";
import axios from "axios";

export default function IssueForm({ initial, onSaved }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [priority, setPriority] = useState(initial?.priority || "Medium");
  const [estimateHours, setEstimateHours] = useState(
    initial?.estimateHours || ""
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initial) {
      setTitle(initial.title || "");
      setDescription(initial.description || "");
      setPriority(initial.priority || "Medium");
      setEstimateHours(initial.estimateHours || "");
    }
  }, [initial]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = {
        title,
        description,
        priority,
        estimateHours: estimateHours ? Number(estimateHours) : undefined,
      };
      let res;
      if (initial?._id) {
        res = await axios.put(`/api/issues/${initial._id}`, payload);
      } else {
        res = await axios.post("/api/issues", payload);
      }
      onSaved(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save issue");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-lg border border-rose-700 bg-rose-950/70 px-3 py-2 text-xs text-rose-100">
          {error}
        </div>
      )}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Priority
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Estimate (hours)
          </label>
          <input
            type="number"
            min="0"
            step="0.5"
            value={estimateHours}
            onChange={(e) => setEstimateHours(e.target.value)}
            className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm"
          />
        </div>
      </div>
      <div className="flex justify-end gap-2">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-400 disabled:opacity-60"
        >
          {saving ? "Saving…" : initial?._id ? "Save changes" : "Create issue"}
        </button>
      </div>
    </form>
  );
}
