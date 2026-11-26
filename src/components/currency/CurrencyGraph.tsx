// 'use client';

// import {
//     ResponsiveContainer,
//     CartesianGrid,
//     XAxis,
//     YAxis,
//     Line,
//     LineChart,
//     Tooltip,
// } from "recharts";


// export default function CurrencyGraph(){
//     const rates = [
//   { date: "2026-11-15", base: "USD", quote: "INR", rate: 88.5 },
//   { date: "2026-11-16", base: "USD", quote: "INR", rate: 88.7 },
//   { date: "2026-11-17", base: "USD", quote: "INR", rate: 88.4 },
//   { date: "2026-11-18", base: "USD", quote: "INR", rate: 78.4 },
//   { date: "2026-11-19", base: "USD", quote: "INR", rate: 68.4 },
// ];

// const chartData = rates.map((item)=> ({
//     "date" : item.date,
//     "rate" : item.rate,
//     "base" : item.base,
//     "quote" : item.quote,
// }))

// return (
//     <section>
//         <div className="w-full h-[320px]">
//             <ResponsiveContainer width="100%" height="100%">
//                 <LineChart data={chartData}>
//                     <CartesianGrid strokeDasharray="4 4" />

//                     <XAxis dataKey="date" />

//                     <YAxis />

//                     <Tooltip />

//                     <Line
//                         type="monotone"
//                         dataKey="rate"
//                         stroke="#3b82f6"
//                         strokeWidth={3}
//                         animationDuration={1000}
//                     />

//                     <Line
//                         type="monotone"
//                         dataKey="base"
//                         stroke="#3bf6e0"
//                         strokeWidth={3}
//                         animationDuration={1000}
//                     />
//                 </LineChart>
//             </ResponsiveContainer>
//         </div>
//     </section>
// );

// }




"use client";

import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Line,
  LineChart,
  Tooltip,
} from "recharts";

import { fetchHistoricalRates } from "@/src/app/services/currencyApi";
import type { ExchangeRate } from "@/src/types/currency/ExchangeRate";

type TimeRange = "1M" | "3M" | "6M" | "1Y";

type ChartData = {
  date: string;
  rate: number;
  base: string;
  quote: string;
};

type CustomTooltipProps = {
  active?: boolean;
  payload?: {
    value?: number;
    payload: ChartData;
  }[];
  label?: string | number;
};

const ranges: TimeRange[] = ["1M", "3M", "6M", "1Y"];

function getDateRange(range: TimeRange) {
  const endDate = new Date();
  const startDate = new Date(endDate);

  switch (range) {
    case "1M":
      startDate.setMonth(startDate.getMonth() - 1);
      break;
    case "3M":
      startDate.setMonth(startDate.getMonth() - 3);
      break;
    case "6M":
      startDate.setMonth(startDate.getMonth() - 6);
      break;
    case "1Y":
      startDate.setFullYear(startDate.getFullYear() - 1);
      break;
  }

  return {
    from: startDate.toISOString().split("T")[0],
    to: endDate.toISOString().split("T")[0],
  };
}


  const CustomTooltip = ({
    active,
    payload,
    label,
  }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload as ChartData;

      return (
        <div className="min-w-[190px] rounded-xl border border-slate-700 bg-slate-900 p-4 shadow-xl">
          <p className="mb-3 text-sm text-slate-400">
            {label}
          </p>

          <div className="mb-2 flex justify-between gap-5">
            <span className="text-sm text-slate-400">Base</span>
            <span className="font-semibold text-white">{data.base}</span>
          </div>

          <div className="mb-3 flex justify-between gap-5">
            <span className="text-sm text-slate-400">Quote</span>
            <span className="font-semibold text-white">{data.quote}</span>
          </div>

          <div className="border-t border-slate-700 pt-3">
            <p className="mb-1 text-xs text-slate-400">Exchange rate</p>
            <p className="text-2xl font-bold text-blue-400">
              {data.rate.toFixed(4)}
            </p>
          </div>
        </div>
      );
    }

    return null;
  };

export default function CurrencyGraph() {
  const [base, setBase] = useState("USD");
  const [quote, setQuote] = useState("INR");
  const [timeRange, setTimeRange] = useState<TimeRange>("1M");

  const [rates, setRates] = useState<ExchangeRate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function getHistoricalRates() {
      setLoading(true);
      setError("");

      try {
        const { from, to } = getDateRange(timeRange);

        const response = await fetchHistoricalRates(
          base,
          quote,
          from,
          to
        );

        if (isMounted) {
          setRates(response);
        }
      } catch (err) {
        if (isMounted) {
          setError("Unable to load historical exchange rates.");
          console.log("Failed to fetch api", err)
          setRates([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    getHistoricalRates();

    return () => {
      isMounted = false;
    };
  }, [base, quote, timeRange]);

  const chartData: ChartData[] = rates.map((item) => ({
    date: item.date,
    rate: item.rate,
    base: item.base,
    quote: item.quote,
  }));


  function handleSwap() {
    setBase(quote);
    setQuote(base);
  }

  return (
    <section className="bg-[#0e152f] py-16">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-10">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Exchange Rate Trends
          </h2>
          <p className="mt-2 text-slate-400">
            Explore historical movements between currencies.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-950 p-6 md:p-8">

          {/* Currency selectors */}
          <div className="mb-8 flex flex-wrap items-end gap-3">
            <div>
              <label className="mb-2 block text-xs text-slate-400">
                Base currency
              </label>
              <select
                value={base}
                onChange={(e) => setBase(e.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
              >
                {["USD", "EUR", "GBP", "INR", "JPY", "CHF", "CAD", "AUD"].map((currency) => (
                  <option key={currency} value={currency}>{currency}</option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleSwap}
              aria-label="Swap currencies"
              className="rounded-xl border border-slate-700 bg-slate-800 p-3 text-blue-400 transition hover:bg-slate-700"
            >
              ⇄
            </button>

            <div>
              <label className="mb-2 block text-xs text-slate-400">
                Quote currency
              </label>
              <select
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
              >
                {["INR", "USD", "EUR", "GBP", "JPY", "CHF", "CAD", "AUD"].map((currency) => (
                  <option key={currency} value={currency}>{currency}</option>
                ))}
              </select>
            </div>

            <div className="ml-auto">
              <p className="mb-2 text-xs text-slate-400">Historical period</p>
              <div className="flex flex-wrap gap-2">
                {ranges.map((range) => (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setTimeRange(range)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                      timeRange === range
                        ? "bg-blue-600 text-white"
                        : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chart heading */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">Selected currency pair</p>
              <h3 className="mt-1 text-2xl font-bold text-white">
                {base} <span className="text-blue-400">/</span> {quote}
              </h3>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              <span className="text-sm text-blue-300">Historical rates</span>
            </div>
          </div>

          {/* Loading state */}
          {loading && (
            <div className="flex h-[320px] items-center justify-center text-slate-400">
              Loading historical rates...
            </div>
          )}

          {/* Error state */}
          {!loading && error && (
            <div className="flex h-[320px] items-center justify-center text-red-400">
              {error}
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && chartData.length === 0 && (
            <div className="flex h-[320px] items-center justify-center text-slate-400">
              No historical rates available for this period.
            </div>
          )}

          {/* Chart */}
          {!loading && !error && chartData.length > 0 && (
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={chartData}
                  margin={{ top: 10, right: 15, left: -15, bottom: 5 }}
                >
                  <CartesianGrid
                    stroke="#1e293b"
                    strokeDasharray="4 4"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="date"
                    tickFormatter={(value) =>
                      new Date(`${value}T00:00:00`).toLocaleDateString(
                        "en-US",
                        { month: "short", day: "numeric" }
                      )
                    }
                    stroke="#64748b"
                    tick={{ fill: "#94a3b8", fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                  />

                  <YAxis
                    domain={["auto", "auto"]}
                    stroke="#64748b"
                    tick={{ fill: "#94a3b8", fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => Number(value).toFixed(2)}
                  />

                  <Tooltip
                    content={<CustomTooltip />}
                    cursor={{ stroke: "#475569", strokeDasharray: "4 4" }}
                  />

                  <Line
                    type="monotone"
                    dataKey="rate"
                    name="Exchange Rate"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ r: 3, fill: "#3b82f6", strokeWidth: 0 }}
                    activeDot={{ r: 6, fill: "#60a5fa", stroke: "#fff" }}
                    animationDuration={800}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          <p className="mt-4 text-xs text-slate-500">
            Rates are historical reference rates from Frankfurter, not real-time trading prices.
          </p>
        </div>
      </div>
    </section>
  );
}
