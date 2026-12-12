
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="bg-[#0e152f] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-24">

        {/* Left Content */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            One Platform. Three Data Experiences.
          </span>

          <h1 className="mt-8 text-5xl font-bold leading-tight md:text-6xl">
            Live Data
            <span className="mt-2 block bg-gradient-to-r from-cyan-400 via-blue-400 to-blue-500 bg-clip-text text-transparent">
              Made Simple.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
            Explore cryptocurrency markets, monitor weather conditions and
            compare global currency exchange rates — all in one place.
          </p>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4 text-sm text-slate-300">
            {[
              "Live Market Data",
              "Weather Forecasts",
              "Currency Conversion",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <Check size={17} className="text-emerald-400" />
                {item}
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/crypto"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold transition hover:bg-blue-500"
            >
              Explore Dashboard
              <ArrowRight size={19} />
            </Link>

            <Link
              href="#dashboards"
              className="rounded-xl border border-slate-600 px-7 py-4 font-semibold transition hover:border-blue-400"
            >
              Explore Features
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative mx-auto aspect-[4/3] w-full max-w-[600px]">
          <Image
            src="/images/Global-Laptop.png"
            alt="Live Data Hub analytics illustration showing cryptocurrency, market data and currency exchange"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain"
            preload
            fetchPriority="high"
          />
        </div>

      </div>
    </section>
  );
}
