
import {
  ChartNoAxesCombined,
  CloudSun,
  ArrowLeftRight,
  ShieldCheck,
  LayoutDashboard,
  Smartphone,
} from "lucide-react";

const features = [
  {
    title: "Cryptocurrency Tracking",
    description:
      "Explore cryptocurrency prices, market capitalization and 24-hour price movements in one place.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Weather Information",
    description:
      "View current weather conditions, forecasts and air quality information for your selected city.",
    icon: CloudSun,
  },
  {
    title: "Currency Conversion",
    description:
      "Browse international currencies and compare exchange rates using reference rate data.",
    icon: ArrowLeftRight,
  },
  {
    title: "Organized Data",
    description:
      "Access different categories of information through dedicated, easy-to-navigate dashboards.",
    icon: LayoutDashboard,
  },
  {
    title: "Simple Experience",
    description:
      "Find the information you need through clean layouts and straightforward navigation.",
    icon: ShieldCheck,
  },
  {
    title: "Responsive Interface",
    description:
      "Use the dashboards across desktop, tablet and mobile screen sizes.",
    icon: Smartphone,
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-[#0e152f] py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Platform Features
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Everything You Need for
            <span className="mt-2 block text-blue-400">
              Better Data Insights.
            </span>
          </h2>

          <p className="mt-5 leading-7 text-slate-400">
            A simple and organized platform to explore market data,
            weather information and currency exchange rates.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-700/80 bg-[#151f3b] p-7 transition duration-300 hover:border-blue-500/50"
              >
                <div className="mb-5 inline-flex rounded-xl bg-blue-500/10 p-3">
                  <Icon size={25} className="text-blue-400" />
                </div>

                <h3 className="text-lg font-semibold text-white">
                  {feature.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
