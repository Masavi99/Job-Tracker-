import type { JobStatus } from "../types";

type Props = {
  query: string;
  setQuery: (v: string) => void;
  status: "All" | JobStatus;
  setStatus: (v: "All" | JobStatus) => void;
  statuses: JobStatus[];
  total: number;
  shown: number;
};

export default function Filters({
  query,
  setQuery,
  status,
  setStatus,
  statuses,
  total,
  shown,
}: Props) {
  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <div className="mb-1 text-sm text-slate-300">Search</div>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-slate-500"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="company, title, notes..."
          />
        </label>

        <label className="block">
          <div className="mb-1 text-sm text-slate-300">Status</div>
          <select
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-slate-500"
            value={status}
            onChange={(e) => setStatus(e.target.value as "All" | JobStatus)}
          >
            <option value="All">All</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="text-sm text-slate-400">
        Showing <span className="text-slate-200">{shown}</span> of{" "}
        <span className="text-slate-200">{total}</span>
      </div>
    </div>
  );
}
