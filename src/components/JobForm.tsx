import { useState } from "react";
import type { Job, JobStatus } from "../types";

function uid(): string {
  return crypto.randomUUID
    ? crypto.randomUUID()
    : String(Date.now() + Math.random());
}

type Props = {
  statuses: JobStatus[];
  onAdd: (job: Job) => void;
};

export default function JobForm({ statuses, onAdd }: Props) {
  const [company, setCompany] = useState<string>("");
  const [title, setTitle] = useState<string>("");
  const [status, setStatus] = useState<JobStatus>("Applied");
  const [url, setUrl] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!company.trim() || !title.trim()) return;

    onAdd({
      id: uid(),
      company: company.trim(),
      title: title.trim(),
      status,
      url: url.trim() || undefined,
      notes: notes.trim() || undefined,
      createdAt: Date.now(),
    });

    setCompany("");
    setTitle("");
    setStatus("Applied");
    setUrl("");
    setNotes("");
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <div className="mb-1 text-sm text-slate-300">Company *</div>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-slate-500"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Acme Inc."
          />
        </label>

        <label className="block">
          <div className="mb-1 text-sm text-slate-300">Title *</div>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-slate-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Frontend Engineer"
          />
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <div className="mb-1 text-sm text-slate-300">Status</div>
          <select
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-slate-500"
            value={status}
            onChange={(e) => setStatus(e.target.value as JobStatus)}
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <div className="mb-1 text-sm text-slate-300">Link</div>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-slate-500"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://job-posting.com"
          />
        </label>
      </div>

      <label className="block">
        <div className="mb-1 text-sm text-slate-300">Notes</div>
        <textarea
          className="h-24 w-full resize-none rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-slate-500"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Recruiter screen on Friday..."
        />
      </label>

      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-500"
      >
        Add job
      </button>
    </form>
  );
}
