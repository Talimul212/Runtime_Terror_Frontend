import { useState } from "react";
import { errorMessage } from "@/lib/api";

/** One AI question: its answer, and what to show while waiting or after a fault. */
export const useAi = <T>() => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const ask = async (question: () => Promise<T>) => {
    setLoading(true);
    setError("");
    try {
      setData(await question());
    } catch (reason) {
      setError(errorMessage(reason));
    }
    setLoading(false);
  };

  return { data, setData, error, loading, ask };
};
