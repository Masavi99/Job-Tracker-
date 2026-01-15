import { useMemo, useState } from "react";
import JobForm from "./components/JobForm";
import Filters from "./components/Filters";
import JobList from "./components/Joblist";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { Job, JobStatus } from "./types";

const STATUSES: JobStatus[] = [
  "Wishlist",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];
export default function App() {
  const [jobs, setJobs] = useLocalStorage<Job[]>("jobs", []);
  const [query, setQuery] = useState<string>("");
  const [status, setStatus] = useState<"All" | JobStatus>("All");
  const filteredJobs = useMemo(() => {
    return jobs
      .filter((j) => (status === "All" ? true : j.status === status))
      .filter((j) => {
        const haystack = `${j.company} ${j.title} ${
          j.notes ?? ""
        }`.toLowerCase();
        return haystack.includes(query.toLowerCase());
      })
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [jobs, query, status]);

  function addJob(newJob: Job) {
    setJobs((prev) => [newJob, ...prev]);
  }

  function deleteJob(id: string) {
    setJobs((prev) => prev.filter((j) => j.id !== id));
  }

  function updateJob(updated: Job) {
    setJobs((prev) => prev.map((j) => (j.id === updated.id ? updated : j)));
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-5xl p-6">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold">Job Tracker</h1>
          <p className="text-slate-400">
            Track applications, interviews, and offers.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
            <h2 className="mb-3 text-lg font-medium">Add a job</h2>
            <JobForm statuses={STATUSES} onAdd={addJob} />
          </section>

          <section className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
            <h2 className="mb-3 text-lg font-medium">Search &amp; filter</h2>
            <Filters
              query={query}
              setQuery={setQuery}
              status={status}
              setStatus={setStatus}
              statuses={STATUSES}
              total={jobs.length}
              shown={filteredJobs.length}
            />
          </section>
        </div>

        <section className="mt-6">
          <JobList
            jobs={filteredJobs}
            onDelete={deleteJob}
            onUpdate={updateJob}
            statuses={STATUSES}
          />
        </section>
      </div>
    </div>
  );
}
