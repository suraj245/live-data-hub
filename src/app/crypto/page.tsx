
"use client";

import { useEffect, useState } from "react";

// Layout components
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

// Common components
import LoadingState from "@/src/components/common/LoadingState";
import ErrorState from "@/src/components/common/ErrorState";

// Crypto components
import CryptoHero from "../../components/crypto/CryptoHero";
import MarketStats from "@/src/components/crypto/MarketStats";
import CoinCard from "@/src/components/crypto/CoinCard";
import TopCoinsTable from "@/src/components/crypto/TopCoinsTable";
import TrendingCoins from "@/src/components/crypto/TrendingCoins";
import MarketOverview from "@/src/components/crypto/MarketOverview";
import CryptoNews from "@/src/components/crypto/CryptoNews";
import CryptoCTA from "@/src/components/crypto/CryptoCTA";

// Types and API
import type { CryptoCoin } from "@/src/types/crypto";
import fetchCryptoMarkets from "@/src/lib/api/cryptoApi";

export default function CryptoPage() {
  // Crypto data
  const [cryptoData, setCryptoData] = useState<CryptoCoin[]>([]);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch crypto data
  async function getCryptoData() {
    try {
      const data = await fetchCryptoMarkets();
      setCryptoData(data);
    } catch (error) {
      console.error("Crypto API Error:", error);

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
    await getCryptoData();
  };

  getData();
}, []);

  return (
    <>
      <Navbar />

      <main>
        {loading ? (
          <LoadingState message="Fetching cryptocurrency market data..." />
        ) : error ? (
          <ErrorState message={error} />
        ) : cryptoData.length === 0 ? (
          <p className="py-20 text-center text-gray-400">
            No cryptocurrency data available.
          </p>
        ) : (
          <>
            <CryptoHero cryptoData={cryptoData} />

            <MarketStats cryptoData={cryptoData} />

            <CoinCard cryptoData={cryptoData} />

            <TopCoinsTable cryptoData={cryptoData} />

            <TrendingCoins />

            <MarketOverview cryptoData={cryptoData} />

            <CryptoNews cryptoData={cryptoData} />

            <CryptoCTA />
          </>
        )}
      </main>

      <Footer />
    </>
  );
}
