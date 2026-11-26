
export default function CurrencyGuide() {
  const steps = [
    {
      number: "01",
      title: "Select Your Amount",
      description:
        "Enter the amount you want to convert using our simple currency converter.",
    },
    {
      number: "02",
      title: "Choose Your Currencies",
      description:
        "Select your base currency and the target currency you want to convert into.",
    },
    {
      number: "03",
      title: "Get Your Exchange Rate",
      description:
        "Our converter retrieves the latest available reference exchange rate.",
    },
    {
      number: "04",
      title: "View Your Result",
      description:
        "Instantly see the converted amount along with the exchange rate and its date.",
    },
  ];

  return (
    <section className="bg-[#0e152f] px-4 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            How Currency Conversion Works
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Convert currencies easily in just a few simple steps using
            our currency converter.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-[#151e3b] border border-slate-700 rounded-2xl p-6 hover:border-blue-500 transition-colors"
            >
              <span className="text-blue-500 text-3xl font-bold">
                {step.number}
              </span>

              <h3 className="text-white text-xl font-semibold mt-5 mb-3">
                {step.title}
              </h3>

              <p className="text-slate-400 text-sm leading-7">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
