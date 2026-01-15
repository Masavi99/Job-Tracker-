import { useState } from "react";
import type { Job, JobStatus } from "../types";

type Props = {
  job: Job;
  statuses: JobStatus[];
  onDelete: (id: string) => void;
  onUpdate: (job: Job) => void;
};

export default function JobCard({ job, onDelete, onUpdate, statuses }: Props) {
  const [isEditing, setIsEditing] = useState(false);

  const [company, setCompany] = useState(job.company);
  const [title, setTitle] = useState(job.title);
  const [status, setStatus] = useState<JobStatus>(job.status);
  const [url, setUrl] = useState(job.url ?? "");
  const [notes, setNotes] = useState(job.notes ?? "");

  function save() {
    if (!company.trim() || !title.trim()) return;

    onUpdate({
      ...job,
      company: company.trim(),
      title: title.trim(),
      status,
      url: url.trim() || undefined,
      notes: notes.trim() || undefined,
    });
    setIsEditing(false);
  }

  function cancel() {
    setCompany(job.company);
    setTitle(job.title);
    setStatus(job.status);
    setUrl(job.url ?? "");
    setNotes(job.notes ?? "");
    setIsEditing(false);
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <div className="flex items-start justify-between gap-3">
        {!isEditing ? (
          <div>
            <div className="text-lg font-semibold">{job.company}</div>
            <div className="text-slate-300">{job.title}</div>
            <div className="mt-2 inline-flex rounded-full border border-slate-700 px-2 py-1 text-xs text-slate-300">
              {job.status}
            </div>
          </div>
        ) : (
          <div className="w-full space-y-2">
            <input
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
            <input
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <select
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              value={status}
              onChange={(e) => setStatus(e.target.value as JobStatus)}
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <input
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
            />
            <textarea
              className="h-20 w-full resize-none rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        )}

        <div className="flex shrink-0 flex-col gap-2">
          {!isEditing ? (
            <>
              <button
                className="rounded-lg border border-slate-700 px-3 py-1 text-sm hover:bg-slate-800"
                onClick={() => setIsEditing(true)}
              >
                Edit
              </button>
              <button
                className="rounded-lg border border-red-900 px-3 py-1 text-sm text-red-300 hover:bg-red-950/40"
                onClick={() => onDelete(job.id)}
              >
                Delete
              </button>
            </>
          ) : (
            <>
              <button
                className="rounded-lg bg-indigo-600 px-3 py-1 text-sm font-medium hover:bg-indigo-500"
                onClick={save}
              >
                Save
              </button>
              <button
                className="rounded-lg border border-slate-700 px-3 py-1 text-sm hover:bg-slate-800"
                onClick={cancel}
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </div>

      {!isEditing && (
        <>
          {job.url ? (
            <a
              className="mt-3 block truncate text-sm text-indigo-300 hover:text-indigo-200"
              href={job.url}
              target="_blank"
              rel="noreferrer"
            >
              {job.url}
            </a>
          ) : null}

          {job.notes ? (
            <p className="mt-3 whitespace-pre-wrap text-sm text-slate-300">
              {job.notes}
            </p>
          ) : null}

          <div className="mt-3 text-xs text-slate-500">
            Added: {new Date(job.createdAt).toLocaleString()}
          </div>
        </>
      )}
    </div>
  );
}
