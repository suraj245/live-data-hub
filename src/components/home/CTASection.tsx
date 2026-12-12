
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-[#0e152f] px-6 py-20">
      <div className="mx-auto max-w-5xl rounded-3xl border border-blue-500/20 bg-gradient-to-r from-[#17264a] to-[#151f3b] px-8 py-16 text-center md:px-16">

        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-400">
          Start Exploring
        </p>

        <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl">
          Your Data. Your Insights.
          <span className="mt-2 block text-blue-400">
            All in One Place.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-7 text-slate-400">
          Explore cryptocurrency markets, check weather conditions
          and discover global currency exchange rates with Live Data Hub.
        </p>

        <div className="mt-9">
          <Link
            href="/crypto"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500"
          >
            Explore Dashboards
            <ArrowRight size={19} />
          </Link>
        </div>

      </div>
    </section>
  );
}
