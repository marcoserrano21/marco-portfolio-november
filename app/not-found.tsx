import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mesh flex min-h-screen items-center justify-center px-6">
      <div className="max-w-md space-y-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-text)]">404</p>
        <h1 className="text-3xl font-bold tracking-tight">That page does not exist.</h1>
        <p className="text-sm text-[var(--muted)]">Head back to the portfolio desktop to browse projects and resume.</p>
        <div className="pt-2">
          <Link href="/" className="lime-chip-btn inline-flex items-center">
            Back to portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
