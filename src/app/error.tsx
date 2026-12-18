"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container-x py-20 text-center">
      <h1 className="text-3xl font-extrabold">Something went wrong</h1>
      <p className="mt-2 text-slate-600">Please try again. If the problem continues, contact us.</p>
      <button onClick={reset} className="btn-brand mt-6">Try again</button>
    </div>
  );
}
