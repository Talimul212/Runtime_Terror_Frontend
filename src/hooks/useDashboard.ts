import { useEffect, useState } from "react";
import { errorMessage, getDashboard } from "@/lib/api";
import type { Dashboard } from "@/lib/types";

/** Loads the matches of the logged-in user each time the page opens. */
export const useDashboard = () => {
  const [data, setData] = useState<Dashboard | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getDashboard()
      .then((result) => active && setData(result))
      .catch((reason) => active && setError(errorMessage(reason)));
    return () => {
      active = false;
    };
  }, []);

  return { data, error };
};
