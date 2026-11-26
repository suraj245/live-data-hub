
"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import type { CurrencyData } from "@/src/types/currency/Currency";
import type { ExchangeRate } from "@/src/types/currency/ExchangeRate";

import { fetchLatestRates } from "@/src/app/services/currencyApi";

interface CurrencySearchProps {
  currencies: CurrencyData[];
}

export default function CurrencySearch({
  currencies,
}: CurrencySearchProps) {

  // User input states
  const [amount, setAmount] = useState("");
  const [base, setBase] = useState("");
  const [quote, setQuote] = useState("");

  // API status states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Conversion result states
  const [convertedAmount, setConvertedAmount] = useState<number | null>(null);
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);
  const [rateDate, setRateDate] = useState("");

  // Clear previous conversion result
  function clearResult() {
    setConvertedAmount(null);
    setExchangeRate(null);
    setRateDate("");
    setError("");
  }

  // Handle currency conversion
  async function handleConvert(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    clearResult();

    const numericAmount = Number(amount);

    // Validate amount
    if (
      amount.trim() === "" ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      setError("Please enter a valid amount.");
      return;
    }

    // Validate currency selections
    if (!base || !quote) {
      setError("Please select both currencies.");
      return;
    }

    // Handle same currency conversion
    if (base === quote) {
      setExchangeRate(1);
      setConvertedAmount(numericAmount);
      setRateDate("Same currency");
      return;
    }

    try {
      setLoading(true);

      // Fetch exchange rate
      const exchangeResponse: ExchangeRate[] =
        await fetchLatestRates(base, quote);

      // Extract latest rate
      const latestRate = exchangeResponse[0];

      if (!latestRate) {
        throw new Error("Exchange rate not available.");
      }

      // Calculate converted amount
      const result = numericAmount * latestRate.rate;

      // Update result states
      setExchangeRate(latestRate.rate);
      setConvertedAmount(result);
      setRateDate(latestRate.date);

    } catch (err) {
      console.error("Currency conversion error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  // Swap selected currencies
  function handleSwap() {
    setBase(quote);
    setQuote(base);
    clearResult();
  }

  // Handle input changes
  function handleAmountChange(value: string) {
    setAmount(value);
    clearResult();
  }

  function handleBaseChange(value: string) {
    setBase(value);
    clearResult();
  }

  function handleQuoteChange(value: string) {
    setQuote(value);
    clearResult();
  }

  return (
    <section className="bg-[#0e152f] px-4 py-16">
      <div className="max-w-3xl mx-auto border border-slate-700 rounded-2xl bg-[#151e3b] p-6 md:p-10 shadow-xl">

        <div className="mb-8">
          <h2 className="text-white text-3xl md:text-4xl font-bold mb-3">
            Currency Converter
          </h2>

          <p className="text-slate-400 text-sm md:text-base">
            Convert currencies with ease using daily reference exchange rates.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleConvert}>

          <div>
            <label
              htmlFor="amount"
              className="block text-slate-300 text-sm font-medium mb-2"
            >
              Amount
            </label>

            <input
              type="number"
              id="amount"
              name="amount"
              min="0"
              step="any"
              value={amount}
              onChange={(e) => handleAmountChange(e.target.value)}
              placeholder="Enter amount"
              className="w-full bg-[#0e152f] border border-slate-600 rounded-lg px-4 py-4 text-white text-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />

            {error && (
              <span className="text-sm text-red-500 ml-5">
                {error}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">

            <div>
              <label
                htmlFor="fromCurrency"
                className="block text-slate-300 text-sm font-medium mb-2"
              >
                From currency
              </label>

              <select
                id="fromCurrency"
                name="fromCurrency"
                onChange={(e) => handleBaseChange(e.target.value)}
                value={base}
                className="w-full bg-[#0e152f] border border-slate-600 rounded-lg px-4 py-4 text-white outline-none focus:border-blue-500"
              >
                <option value="">Select Curreny</option>

                {currencies.map((item) => (
                  <option key={item.iso_code} value={item.iso_code}>
                    {item.iso_code} - {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-center pb-1">
              <button
                type="button"
                aria-label="Swap currencies"
                onClick={handleSwap}
                className="w-12 h-12 rounded-full border border-slate-600 text-blue-400 hover:bg-blue-600 hover:text-white transition-colors flex items-center justify-center text-xl"
              >
                ⇄
              </button>
            </div>

            <div>
              <label
                htmlFor="toCurrency"
                className="block text-slate-300 text-sm font-medium mb-2"
              >
                To currency
              </label>

              <select
                id="toCurrency"
                name="toCurrency"
                onChange={(e) => handleQuoteChange(e.target.value)}
                value={quote}
                className="w-full bg-[#0e152f] border border-slate-600 rounded-lg px-4 py-4 text-white outline-none focus:border-blue-500"
              >
                <option value="">Select Currency</option>

                {currencies.map((item) => (
                  <option key={item.iso_code} value={item.iso_code}>
                    {item.iso_code} - {item.name}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg py-4 rounded-lg transition-colors disabled:opacity-50"
          >
            {loading ? "Converting..." : "convert"}
          </button>

        </form>

        {convertedAmount !== null && exchangeRate !== null && (
          <div className="mt-8 rounded-xl bg-[#0e152f] border border-slate-700 p-5">

            <p className="text-slate-400 text-sm mb-2">
              Converted amount
            </p>

            <p className="text-white text-3xl md:text-4xl font-bold">
              {convertedAmount.toLocaleString(undefined, {
                maximumFractionDigits: 4,
              })}

              <span className="text-blue-400 text-xl ml-2">
                {base} - {quote}
              </span>
            </p>

            <p className="text-slate-400 text-sm mt-3">
              1 {base} = {exchangeRate} {quote}
            </p>

            <p className="text-slate-500 text-xs mt-2">
              Rate date: {rateDate}
            </p>

            <p className="text-slate-500 text-xs mt-3">
              Exchange rates are reference rates and may not reflect real-time market prices.
            </p>

          </div>
        )}

      </div>
    </section>
  );
}
