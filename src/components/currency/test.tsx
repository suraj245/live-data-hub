
"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";

import type { CurrencyData } from "@/src/types/currency/Currency";
import type { ExchangeRate } from "@/src/types/currency/ExchangeRate";

import { fetchLatestRates } from "@/src/app/services/currencyApi";

// 1. Define the props received from the parent component
interface CurrencySearchProps {
  currencies: CurrencyData[];
}

export default function CurrencySearch({
  currencies,
}: CurrencySearchProps) {

  // 2. State variables
  const [amount, setAmount] = useState("");
  const [base, setBase] = useState("");
  const [quote, setQuote] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [convertedAmount, setConvertedAmount] = useState<number | null>(null);
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);
  const [rateDate, setRateDate] = useState("");

  // 3. Handle form submission
  async function handleConvert(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    // Clear previous errors and results
    setError("");
    setConvertedAmount(null);
    setExchangeRate(null);
    setRateDate("");

    // 4. Validate user inputs
    const numericAmount = Number(amount);

    if (!amount || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    if (!base || !quote) {
      setError("Please select both currencies.");
      return;
    }

    // 5. If both currencies are the same, conversion rate is 1
    if (base === quote) {
      setExchangeRate(1);
      setConvertedAmount(numericAmount);
      setRateDate("Same currency");
      return;
    }

    // 6. Fetch exchange rate from API
    try {
      setLoading(true);

      const exchangeResponse: ExchangeRate[] =
        await fetchLatestRates(base, quote);

      // 7. Extract the first exchange rate from the API response
      const latestRate = exchangeResponse[0];

      if (!latestRate) {
        throw new Error("Exchange rate not available.");
      }

      // 8. Calculate converted amount
      const result = numericAmount * latestRate.rate;

      // 9. Update state with API results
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
      // 10. Stop loading whether request succeeds or fails
      setLoading(false);
    }
  }

  // 11. UI
  return (
    <section className="mx-auto max-w-3xl p-6">

      <h2 className="mb-6 text-2xl font-bold">
        Currency Converter
      </h2>

      <form onSubmit={handleConvert} className="space-y-5">

        {/* Amount */}
        <div>
          <label className="mb-2 block">
            Amount
          </label>

          <input
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full rounded border p-3"
          />
        </div>

        {/* Base currency */}
        <div>
          <label className="mb-2 block">
            From Currency
          </label>

          <select
            value={base}
            onChange={(e) => setBase(e.target.value)}
            className="w-full rounded border p-3"
          >
            <option value="">Select base currency</option>

            {currencies.map((item) => (
              <option key={item.iso_code} value={item.iso_code}>
                {item.iso_code} - {item.name}
              </option>
            ))}
          </select>
        </div>

        {/* Quote currency */}
        <div>
          <label className="mb-2 block">
            To Currency
          </label>

          <select
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            className="w-full rounded border p-3"
          >
            <option value="">Select target currency</option>

            {currencies.map((item) => (
              <option key={item.iso_code} value={item.iso_code}>
                {item.iso_code} - {item.name}
              </option>
            ))}
          </select>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={loading}
          className="rounded bg-blue-600 px-6 py-3 text-white disabled:opacity-50"
        >
          {loading ? "Converting..." : "Convert"}
        </button>

      </form>

      {/* Error message */}
      {error && (
        <p className="mt-4 text-red-600">
          {error}
        </p>
      )}

      {/* Conversion result */}
      {convertedAmount !== null && exchangeRate !== null && (
        <div className="mt-6 rounded border p-5">

          <h3 className="text-lg font-semibold">
            Conversion Result
          </h3>

          <p className="mt-3 text-2xl font-bold">
            {Number(amount).toLocaleString()} {base}
            {" = "}
            {convertedAmount.toLocaleString(undefined, {
              maximumFractionDigits: 4,
            })} {quote}
          </p>

          <p className="mt-2 text-sm text-gray-600">
            Exchange Rate: 1 {base} = {exchangeRate} {quote}
          </p>

          <p className="mt-1 text-sm text-gray-600">
            Rate Date: {rateDate}
          </p>

        </div>
      )}

    </section>
  );
}
