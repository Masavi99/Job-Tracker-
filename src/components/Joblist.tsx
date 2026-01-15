import type { Job, JobStatus } from "../types";
import JobCard from "./JobCard";

type Props = {
  jobs: Job[];
  statuses: JobStatus[];
  onDelete: (id: string) => void;
  onUpdate: (job: Job) => void;
};

export default function JobList({ jobs, onDelete, onUpdate, statuses }: Props) {
  if (jobs.length === 0) {
    return (
      <div className="mt-6 rounded-xl border border-dashed border-slate-800 p-8 text-center text-slate-400">
        No jobs yet. Add one above.
      </div>
    );
  }

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          onDelete={onDelete}
          onUpdate={onUpdate}
          statuses={statuses}
        />
      ))}
    </div>
  );
}
