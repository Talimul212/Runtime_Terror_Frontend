import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-3xl">We can’t find this page</h1>
      <p className="text-muted">
        The link may be old, or the job may have been removed.
      </p>
      <Link href="/jobs" className="btn btn-primary">
        See all jobs
      </Link>
    </div>
  );
}
