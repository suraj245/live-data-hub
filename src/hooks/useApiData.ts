
import { useEffect, useState } from "react";

type ApiFunction<T> = (signal: AbortSignal) => Promise<T>;

export default function useApiData<T>(apiFunction: ApiFunction<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      try {
        setLoading(true);
        setError("");

        const result = await apiFunction(controller.signal);

        if (!controller.signal.aborted) {
          setData(result);
        }
      } catch (error) {
        if (controller.signal.aborted) return;

        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, [apiFunction]);

  return { data, loading, error };
}
