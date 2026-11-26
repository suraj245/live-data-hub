
import Image from "next/image";
import Link from "next/link";
import logo from "../../uploads/images/currency.png";

export default function CurrencyHero() {
  return (
    <section className="relative overflow-hidden bg-[#0e152f] px-4 py-16 md:py-24">

      {/* Background effects */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
      <div className="absolute -bottom-32 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Hero content */}
          <div className="flex flex-col items-start">

            {/* Status badge */}
            <div className="inline-flex items-center gap-2 border border-emerald-500/20 bg-emerald-500/10 rounded-full px-4 py-2 mb-7">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>

              <span className="text-emerald-400 text-sm font-medium tracking-wide">
                Daily Currency Reference Rates
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight">
              Currency Exchange
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500 mt-2">
                Made Simple
              </span>
            </h1>

            {/* Description */}
            <p className="text-slate-300 text-base md:text-lg leading-8 mt-7 max-w-xl">
              Explore international currencies, compare available exchange
              rates and convert currencies with ease, all in one place.
            </p>

            {/* Feature highlights */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 mt-7 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span>
                Multiple currencies
              </span>

              <span className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span>
                Easy conversion
              </span>

              <span className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span>
                Reference rate dates
              </span>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 mt-9">

              <Link
                href="#currency-converter"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1"
              >
                Explore Currency
                <span>→</span>
              </Link>

              <Link
                href="#popular-rates"
                className="inline-flex items-center justify-center border border-slate-600 hover:border-blue-400 hover:bg-blue-500/10 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-300"
              >
                Popular Rates
              </Link>

            </div>

          </div>

          {/* Hero image */}
          <div className="relative flex items-center justify-center">

            <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-blue-500/10 rounded-full blur-3xl" />

            <div className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-5 md:p-8 shadow-2xl shadow-blue-950/40">

              <Image
                src={logo}
                alt="Currency exchange illustration"
                priority
                sizes="(max-width: 768px) 90vw, 45vw"
                className="w-full h-auto object-contain drop-shadow-[0_15px_35px_rgba(59,130,246,0.2)]"
              />

              <div className="absolute -bottom-5 left-5 md:left-8 rounded-xl border border-slate-600/70 bg-[#151e3b] px-4 py-3 shadow-xl">
                <p className="text-xs text-slate-400">
                  Simple currency conversion
                </p>
                <p className="text-white font-semibold text-sm mt-1">
                  Explore global currencies
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
