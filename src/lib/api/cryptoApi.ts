
import type { CryptoCoin } from "@/src/types/crypto";

export default async function fetchCryptoMarkets(): Promise<CryptoCoin[]> {
  try {
    const response = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
    );

    if (!response.ok) {
      throw new Error(
        `Failed to fetch crypto data: ${response.status}`
      );
    }

    const data: CryptoCoin[] = await response.json();

    return data;
  } catch (error) {
    console.error("Error fetching crypto markets:", error);
    throw error;
  }
}
