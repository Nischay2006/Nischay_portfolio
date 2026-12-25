import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-sky-400">
        404 · Route Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
        Page does not exist.
      </h1>
      <p className="mt-3 text-sm text-slate-400 sm:text-base">
        The route you requested could not be found in this portfolio.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-2.5 text-xs font-bold text-white transition-all hover:from-blue-500 hover:to-sky-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
