import Link from "next/link";
import { SparkleAccent } from "@/components/ui/SparkleAccent";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center sm:px-6">
      <SparkleAccent className="h-4 w-4 text-[var(--lk-maroon)]" />
      <p className="mt-4 text-xs uppercase tracking-[0.24em] text-[var(--lk-grey-500)]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-4xl font-normal text-[var(--lk-black)] sm:text-5xl">
        This page could not be found.
      </h1>
      <p className="mt-4 text-sm text-[var(--lk-grey-700)]">
        The piece or editorial you are looking for may have moved or is no
        longer in the current archive.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/shop"
          className="bg-[var(--lk-maroon)] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-maroon-dark)]"
        >
          Browse Collection
        </Link>
        <Link
          href="/"
          className="border border-[var(--lk-black)] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-black)] transition-colors hover:bg-[var(--lk-grey-100)]"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
