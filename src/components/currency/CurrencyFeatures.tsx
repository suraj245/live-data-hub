
import {
  RefreshCw,
  Globe,
  Zap,
  ShieldCheck,
} from "lucide-react";

export default function CurrencyFeatures() {
  const features = [
    {
      icon: Globe,
      title: "Multiple Currencies",
      description:
        "Explore a wide range of international currencies and convert between supported currency pairs.",
    },
    {
      icon: RefreshCw,
      title: "Updated Reference Rates",
      description:
        "Access the latest available reference exchange rates with their corresponding publication dates.",
    },
    {
      icon: Zap,
      title: "Simple Conversion",
      description:
        "Convert currencies quickly with an easy-to-use interface and instant calculation.",
    },
    {
      icon: ShieldCheck,
      title: "Transparent Information",
      description:
        "View exchange rates and their dates so you understand which reference data is being used.",
    },
  ];

  return (
    <section className="bg-[#0e152f] px-4 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why Choose Live Data Hub?
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto">
            Everything you need for a simple and convenient
            currency conversion experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="bg-[#151e3b] border border-slate-700 rounded-2xl p-7 hover:border-blue-500 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-600/10 flex items-center justify-center mb-6">
                  <Icon className="text-blue-500 w-7 h-7" />
                </div>

                <h3 className="text-white text-xl font-semibold mb-3">
                  {feature.title}
                </h3>

                <p className="text-slate-400 text-sm leading-7">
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
