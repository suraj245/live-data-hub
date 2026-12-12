
import { ArrowRight, LayoutDashboard, Search, ChartNoAxesCombined } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Choose a Dashboard",
    description:
      "Select the information you want to explore: cryptocurrency, weather or currency exchange.",
    icon: LayoutDashboard,
  },
  {
    number: "02",
    title: "Explore the Data",
    description:
      "Browse the available information through organized sections and interactive components.",
    icon: Search,
  },
  {
    number: "03",
    title: "View Insights",
    description:
      "Understand market movements, weather conditions and exchange rates in one place.",
    icon: ChartNoAxesCombined,
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#0e152f] py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            How It Works
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Simple to Explore,
            <span className="mt-2 block text-blue-400">
              Easy to Understand.
            </span>
          </h2>

          <p className="mt-5 leading-7 text-slate-400">
            Get started with Live Data Hub in three simple steps.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative">
                <div className="h-full rounded-2xl border border-slate-700/80 bg-[#151f3b] p-8">

                  <div className="mb-7 flex items-center justify-between">
                    <div className="rounded-xl bg-blue-500/10 p-3">
                      <Icon size={26} className="text-blue-400" />
                    </div>

                    <span className="text-3xl font-bold text-slate-700">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-400">
                    {step.description}
                  </p>
                </div>

                {index !== steps.length - 1 && (
                  <ArrowRight
                    size={20}
                    className="absolute -right-6 top-1/2 hidden -translate-y-1/2 text-slate-600 md:block"
                  />
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
