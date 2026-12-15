import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[70dvh] max-w-3xl flex-col items-start justify-center space-y-6 px-4 py-24 sm:px-6">
      <p className="font-editorial text-xs font-semibold uppercase tracking-[0.22em] text-electric">
        404 · Page Not Found
      </p>
      <h1 className="font-display text-4xl font-bold text-soft-white sm:text-5xl">
        This route doesn’t exist.
      </h1>
      <p className="text-base text-muted-gray">
        The page you requested could not be found. Return to Joseph Ananda
        Tristan’s portfolio homepage to explore projects, experience, and CV
        downloads.
      </p>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center rounded-lg bg-electric px-5 py-3 text-sm font-semibold text-soft-white hover:bg-electric/90"
      >
        Back to Portfolio
      </Link>
    </main>
  );
}