
import Link from "next/link";
import { ArrowUpRight, Coins, CloudSun, RefreshCw } from "lucide-react";

const dashboards = [
  {
    title: "Cryptocurrency",
    description:
      "Explore cryptocurrency prices, market movements and popular digital assets.",
    href: "/crypto",
    label: "Explore Crypto",
    icon: Coins,
    iconColor: "text-orange-400",
    iconBg: "bg-orange-400/10",
  },
  {
    title: "Weather",
    description:
      "Check current weather conditions, forecasts and air quality information.",
    href: "/weather",
    label: "Explore Weather",
    icon: CloudSun,
    iconColor: "text-sky-400",
    iconBg: "bg-sky-400/10",
  },
  {
    title: "Currency Exchange",
    description:
      "Browse international currencies and compare exchange rates with ease.",
    href: "/currency",
    label: "Explore Currency",
    icon: RefreshCw,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-400/10",
  },
];

export default function DashboardPreview() {
  return (
    <section id="dashboards" className="bg-[#0e152f] py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Explore Our Dashboards
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Everything You Need,
            <span className="block mt-2 text-blue-400">
              All in One Place.
            </span>
          </h2>

          <p className="mt-5 leading-7 text-slate-400">
            Access dedicated dashboards for cryptocurrency markets,
            weather updates and global currency exchange rates.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {dashboards.map((dashboard) => {
            const Icon = dashboard.icon;

            return (
              <div
                key={dashboard.title}
                className="group rounded-2xl border border-slate-700/80 bg-[#151f3b] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50"
              >
                <div
                  className={`mb-6 inline-flex rounded-xl p-4 ${dashboard.iconBg}`}
                >
                  <Icon size={28} className={dashboard.iconColor} />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {dashboard.title}
                </h3>

                <p className="mt-4 min-h-20 leading-7 text-slate-400">
                  {dashboard.description}
                </p>

                <Link
                  href={dashboard.href}
                  className="mt-7 inline-flex items-center gap-2 font-semibold text-blue-400 transition group-hover:text-blue-300"
                >
                  {dashboard.label}
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
