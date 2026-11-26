
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is a currency exchange rate?",
    answer:
      "A currency exchange rate represents the value of one currency compared with another. For example, if 1 USD equals 93 INR, you would receive 93 INR for every US dollar using that reference rate.",
  },
  {
    question: "How does the currency converter work?",
    answer:
      "Enter an amount, select your base currency and target currency, and submit the form. The converter retrieves the available exchange rate and calculates the converted amount.",
  },
  {
    question: "How often are exchange rates updated?",
    answer:
      "Live Data Hub uses Frankfurter reference rates. These rates are updated according to the underlying data providers' publication schedules and are not real-time trading prices.",
  },
  {
    question: "Are the exchange rates real-time?",
    answer:
      "No. The rates displayed are reference exchange rates. Actual bank, card provider and foreign exchange transaction rates may differ.",
  },
  {
    question: "Can I convert between different currencies?",
    answer:
      "Yes. You can select any supported base and target currency available in the currency dropdowns.",
  },
  {
    question: "Does the currency converter require an account?",
    answer:
      "No account is required to use the currency converter on Live Data Hub.",
  },
];

export default function CurrencyFAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  function handleToggle(index: number) {
    setActiveIndex(activeIndex === index ? null : index);
  }

  return (
    <section className="bg-[#0e152f] px-4 py-16">
      <div className="max-w-4xl mx-auto">

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>

          <p className="text-slate-400">
            Find answers to common questions about currency conversion.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-slate-700 rounded-xl bg-[#151e3b] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => handleToggle(index)}
                aria-expanded={activeIndex === index}
                className="w-full flex items-center justify-between gap-4 text-left p-5 text-white font-medium hover:text-blue-400 transition-colors"
              >
                {faq.question}

                <ChevronDown
                  className={`w-5 h-5 text-blue-400 shrink-0 transition-transform duration-300 ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeIndex === index && (
                <div className="px-5 pb-5 text-slate-400 text-sm leading-7">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
