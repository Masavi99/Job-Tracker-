export type JobStatus =
  | "Wishlist"
  | "Applied"
  | "Interview"
  | "Offer"
  | "Rejected";

export type Job = {
  id: string;
  company: string;
  title: string;
  status: JobStatus;
  url?: string;
  notes?: string;
  createdAt: number;
};
