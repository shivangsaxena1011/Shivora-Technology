import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center px-4 pt-28 pb-20 sm:px-6 lg:px-8">
      <div className="max-w-xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F472B6]">
          404 &bull; Page Not Found
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          This page does not exist.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-300">
          The page you requested may have moved or the URL may be incorrect.
          Explore our services or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#130B24] px-5 py-3 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#A855F7]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#EC4899] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            <span>Explore Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
