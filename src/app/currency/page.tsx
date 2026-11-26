
'use client';

import { useState, useEffect } from "react";

import Navbar from "@/src/components/Navbar";
import CurrencyHero from "@/src/components/currency/CurrencyHero";
import CurrencySearch from "@/src/components/currency/CurrencySearch";
import PopularPairs from "@/src/components/currency/PopularPairs";
import CurrencyGuide from "@/src/components/currency/CurrencyGuide";
import CurrencyFeatures from "@/src/components/currency/CurrencyFeatures";
import CurrencyFAQ from "@/src/components/currency/CurrencyFAQ";
import CurrencyGraph from "@/src/components/currency/CurrencyGraph"

import type { CurrencyData } from "@/src/types/currency/Currency";
import fetchCurrencies from "@/src/app/services/currencyApi";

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
            // console.log("Currency Data:", currencyData);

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
        <section className="bg-[#0e152f]">
            <Navbar />
            <CurrencyHero />
            <CurrencySearch currencies={currencies}/>
            <PopularPairs />
            <CurrencyGuide />
            <CurrencyGraph />
            <CurrencyFeatures />
            <CurrencyFAQ />
            
        </section>
    );
}
