
"use client";

import { useEffect, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import type { ExchangeRate } from "@/src/types/currency/ExchangeRate";
import { fetchPopularRates } from "@/src/app/services/currencyApi";

const popularPairs = [
  { base: "USD", quote: "INR" },
  { base: "USD", quote: "GBP" },
  { base: "USD", quote: "JPY" },
  { base: "EUR", quote: "USD" },
  { base: "EUR", quote: "INR" },
  { base: "GBP", quote: "INR" },
];

export default function PopularPairs() {
  const [rates, setRates] = useState<ExchangeRate[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function getPopularRates() {
      try {
        setLoading(true);
        setError("");

        const [usdRates, eurRates, gbpRates] = await Promise.all([
          fetchPopularRates("USD", ["INR", "GBP", "JPY"]),
          fetchPopularRates("EUR", ["USD", "INR"]),
          fetchPopularRates("GBP", ["INR"]),
        ]);

        if (isMounted) {
          setRates([...usdRates, ...eurRates, ...gbpRates]);
        }
      } catch (err) {
        console.error("Popular rates error:", err);

        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load popular exchange rates."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    getPopularRates();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="bg-[#0e152f] px-4 py-16">
      <div className="max-w-7xl mx-auto border border-slate-700 rounded-2xl bg-[#151e3b] p-6 md:p-10 shadow-xl">

        {/* Section heading */}
        <div className="mb-8">
          <h2 className="text-blue-500 text-center text-2xl md:text-3xl font-bold">
            Popular Exchange Rates
          </h2>

          <p className="text-blue-300 text-center mt-3 text-sm md:text-base">
            Explore popular currency exchange rates used around the world.
          </p>
        </div>

        {/* Loading state */}
        {loading && (
          <p className="text-center text-slate-400 py-10">
            Loading exchange rates...
          </p>
        )}

        {/* Error state */}
        {error && (
          <p role="alert" className="text-center text-red-500 py-10">
            {error}
          </p>
        )}

        {/* Popular currency cards */}
        {!loading && !error && (
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            grabCursor={true}
            slidesPerView={1}
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="popular-pairs-swiper"
          >
            {popularPairs.map((pair) => {
              const rateData = rates.find(
                (item) =>
                  item.base === pair.base &&
                  item.quote === pair.quote
              );

              return (
                <SwiperSlide key={`${pair.base}-${pair.quote}`}>

                  <div className="border border-slate-600 rounded-2xl text-white px-5 py-7 bg-[#0e152f] hover:border-blue-500 transition-colors min-h-40">

                    <h3 className="text-lg font-semibold">
                      {pair.base}
                      <span className="text-blue-400 mx-2">→</span>
                      {pair.quote}
                    </h3>

                    {rateData ? (
                      <>
                        <p className="text-2xl font-bold mt-4 text-blue-400">
                          {rateData.rate.toLocaleString(undefined, {
                            maximumFractionDigits: 4,
                          })}
                        </p>

                        <p className="text-sm text-slate-400 mt-2">
                          1 {pair.base} = {rateData.rate} {pair.quote}
                        </p>

                        <p className="text-xs text-slate-500 mt-3">
                          Rate date: {rateData.date}
                        </p>
                      </>
                    ) : (
                      <p className="text-sm text-slate-400 mt-4">
                        Rate unavailable
                      </p>
                    )}

                  </div>

                </SwiperSlide>
              );
            })}
          </Swiper>
        )}

      </div>
    </section>
  );
}
