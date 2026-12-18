"use client";

import { useEffect, useState, type FormEvent } from "react";

const STORAGE_KEY = "biotech-trials-v1";

type TrialRecord = {
  id: string;
  title: string;
  status: string;
  note: string;
  created: string;
};

export function TrialTracker() {
  const [records, setRecords] = useState<TrialRecord[]>([]);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Not yet started");
  const [note, setNote] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setRecords(JSON.parse(raw) as TrialRecord[]);
    } catch {
      setRecords([]);
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // Storage can be unavailable; the tracker still works for the session.
    }
  }, [records]);

  const add = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim()) return;
    setRecords((current) => [
      {
        id: `${Date.now()}`,
        title: title.trim(),
        status,
        note: note.trim(),
        created: new Date().toISOString(),
      },
      ...current,
    ]);
    setTitle("");
    setNote("");
  };

  const visible = records.filter((record) => filter === "All" || record.status === filter);

  return (
    <div>
      <form onSubmit={add} className="grid gap-3 md:grid-cols-[1.4fr_0.8fr_1fr_auto] md:items-end">
        <label className="control">
          <span>Study or trial title</span>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. A study of a biomarker"
            className="input"
          />
        </label>
        <label className="control">
          <span>Status</span>
          <select value={status} onChange={(event) => setStatus(event.target.value)} className="select">
            <option>Not yet started</option>
            <option>Recruiting</option>
            <option>Active, not recruiting</option>
            <option>Completed</option>
            <option>Unknown</option>
          </select>
        </label>
        <label className="control">
          <span>Note (optional)</span>
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Anything you want to remember"
            className="input"
          />
        </label>
        <button type="submit" className="btn btn-primary">Add local record</button>
      </form>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <label className="text-sm">
          Filter:{" "}
          <select value={filter} onChange={(event) => setFilter(event.target.value)} className="select">
            <option>All</option>
            <option>Not yet started</option>
            <option>Recruiting</option>
            <option>Active, not recruiting</option>
            <option>Completed</option>
            <option>Unknown</option>
          </select>
        </label>
        <button type="button" className="btn btn-ghost" onClick={() => setRecords([])}>
          Clear local records
        </button>
        <span className="tiny muted">
          Stored only in this browser. This is not a clinical trial registry and not medical advice.
        </span>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-white/15 text-left text-[#a9b8ad]">
              <th className="py-2 pr-3">Title</th>
              <th className="py-2 pr-3">Status</th>
              <th className="py-2 pr-3">Note</th>
              <th className="py-2">Added</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((record) => (
              <tr key={record.id} className="border-b border-white/10 align-top">
                <td className="py-3 pr-3">{record.title}</td>
                <td className="py-3 pr-3">{record.status}</td>
                <td className="py-3 pr-3">{record.note || "—"}</td>
                <td className="py-3 text-[#a9b8ad]">
                  {new Date(record.created).toLocaleDateString()}
                </td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td className="py-4 text-[#a9b8ad]" colSpan={4}>
                  No local records yet. Add a study you are researching; verify details with the
                  official registry and a clinician.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}