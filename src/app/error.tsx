"use client";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div className="wrap flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-3xl">This page could not be loaded</h1>
      <p className="text-muted">
        The server did not answer. Please try again in a moment.
      </p>
      <button onClick={() => retry()} className="btn btn-primary">
        Try again
      </button>
    </div>
  );
}
