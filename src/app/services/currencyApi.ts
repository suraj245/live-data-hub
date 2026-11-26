// fetchCurrencies()
// fetchLatestRates(base: string)
// fetchHistoricalRates(...)


import type { CurrencyData } from "@/src/types/currency/Currency";
import type { ExchangeRate } from "@/src/types/currency/ExchangeRate";
// import { promises } from "dns";


export default async function fetchCurrencies(): Promise<CurrencyData[]> {

    const BASE_URL = "https://api.frankfurter.dev/v2";

    try {
        const currencyResponse = await fetch(`${BASE_URL}/currencies`);

        if (!currencyResponse.ok) {
            throw new Error("Failed to fetch currencies");
        }

        const currency: CurrencyData[] = await currencyResponse.json();

        return currency;

    } catch (error) {
        console.error("Error fetching currencies:", error);
        throw error;
    }
}


export  async function fetchLatestRates(base:string, quote:string ): Promise<ExchangeRate[]> {

    const BASE_URL = "https://api.frankfurter.dev/v2";

    try{
        const RatesResponse = await fetch(`${BASE_URL}/rates?base=${base}&quotes=${quote}`);

        if(!RatesResponse.ok){
            throw new Error("Failed to fetch rates");
        }

        const Rates : ExchangeRate[] = await RatesResponse.json();

        return Rates;

    }
    catch(error){
        console.log("Error fetching API", error);
        throw error;
    }
}



export async function fetchPopularRates(base:string, quotes: string[]): Promise<ExchangeRate[]> {
    const Base =  "https://api.frankfurter.dev/v2";

    const params = new URLSearchParams({
        base,
        quotes: quotes.join(','),
    } )

    try{
        // const PopularRates = await fetch(`${Base}/rates?base=${base}&quotes=${quotes.join(',')}`)
        const PopularRates = await fetch(`${Base}/rates?${params.toString()}`)

        if(!PopularRates.ok){
            throw new Error('Failed to fetch APi')
        }

        const response: ExchangeRate[] = await PopularRates.json()
        return response;
    }
    catch(error){
        console.log("error fetching popular rates",error);
        throw error;
    }

}


export async function fetchHistoricalRates(
  base: string,
  quote: string,
  from: string,
  to: string
): Promise<ExchangeRate[]> {
  const BASE_URL = "https://api.frankfurter.dev/v2";

  const params = new URLSearchParams({
    base,
    quotes: quote,
    from,
    to,
  });

  try {
    const response = await fetch(
      `${BASE_URL}/rates?${params.toString()}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch historical exchange rates");
    }

    const rates: ExchangeRate[] = await response.json();

    return rates;
  } catch (error) {
    console.error("Error fetching historical rates:", error);
    throw error;
  }
}

//Below code converts new params object

// const params = new URLSearchParams({
//   base: "USD",
//   quotes: "INR",
// });

//output
// console.log(params.toString());

//base=USD&quotes=INR