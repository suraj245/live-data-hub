
"use client";

import { useEffect, useState } from "react";

// Layout components
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";

// Common components
import LoadingState from "@/src/components/common/LoadingState";
import ErrorState from "@/src/components/common/ErrorState";

// Currency components
import CurrencyHero from "@/src/components/currency/CurrencyHero";
import CurrencySearch from "@/src/components/currency/CurrencySearch";
import PopularPairs from "@/src/components/currency/PopularPairs";
import CurrencyGuide from "@/src/components/currency/CurrencyGuide";
import CurrencyFeatures from "@/src/components/currency/CurrencyFeatures";
import CurrencyFAQ from "@/src/components/currency/CurrencyFAQ";
import CurrencyGraph from "@/src/components/currency/CurrencyGraph";

// Types and API
import type { CurrencyData } from "@/src/types/currency/Currency";
import fetchCurrencies from "@/src/lib/api/currencyApi";

export default function CurrencyPage() {
  // Currency data
  const [currencies, setCurrencies] = useState<CurrencyData[]>([]);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch currency data
  async function getCurrencyData() {
    try {
      const currencyData = await fetchCurrencies();
      setCurrencies(currencyData);
    } catch (error) {
      console.error("Currency API Error:", error);

      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Something went wrong!");
      }
    } finally {
      setLoading(false);
    }
  }

  // Call API when component mounts
  useEffect(() => {
    const getData = async () => {
      await getCurrencyData();
    };

    getData();
  }, []);

  return (
    <section className="min-h-screen bg-[#0e152f]">
      <Navbar />

      <main>
        {loading ? (
          <LoadingState message="Loading available currencies..." />
        ) : error ? (
          <ErrorState message={error} />
        ) : currencies.length === 0 ? (
          <p className="py-20 text-center text-gray-400">
            No currency data available.
          </p>
        ) : (
          <>
            <CurrencyHero />

            <CurrencySearch currencies={currencies} />

            <PopularPairs />

            <CurrencyGuide />

            <CurrencyGraph />

            <CurrencyFeatures />

            <CurrencyFAQ />
          </>
        )}
      </main>

      <Footer />
    </section>
  );
}
