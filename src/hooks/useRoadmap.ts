import { useEffect, useState } from "react";
import { errorMessage, getRoadmap } from "@/lib/api";
import type { Roadmap } from "@/lib/types";

/** The saved roadmap: undefined while it loads, null if there is none. */
export const useRoadmap = () => {
  const [roadmap, setRoadmap] = useState<Roadmap | null | undefined>();
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getRoadmap()
      .then((result) => active && setRoadmap(result))
      .catch((reason) => active && setError(errorMessage(reason)));
    return () => {
      active = false;
    };
  }, []);

  return { roadmap, setRoadmap, error };
};
