import { useCallback, useEffect, useState } from "react";
import { errorMessage, getAdminPage } from "@/lib/api";

const PAGE_SIZE = 20;

/** One page of an admin list with search and one filter, such as `show` or `role`. */
export const useAdminList = <T>(path: string, filterName: string) => {
  const [query, setQuery] = useState({ search: "", filter: "", page: 1 });
  const [version, setVersion] = useState(0);
  const [data, setData] = useState<{ items: T[]; total: number } | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({
      page: String(query.page),
      limit: String(PAGE_SIZE),
    });
    if (query.search) params.set("search", query.search);
    if (query.filter) params.set(filterName, query.filter);

    getAdminPage<T>(`${path}?${params}`)
      .then((result) => {
        if (!active) return;
        // The last item of the last page was deleted: go one page back.
        if (result.items.length === 0 && query.page > 1) {
          setQuery((old) => ({ ...old, page: old.page - 1 }));
          return;
        }
        setData(result);
        setError("");
      })
      .catch((reason) => active && setError(errorMessage(reason)));
    return () => {
      active = false;
    };
  }, [path, filterName, query, version]);

  return {
    data,
    error,
    ...query,
    pages: Math.ceil((data?.total ?? 0) / PAGE_SIZE),
    setSearch: (search: string) =>
      setQuery((old) => ({ ...old, search, page: 1 })),
    setFilter: (filter: string) =>
      setQuery((old) => ({ ...old, filter, page: 1 })),
    setPage: (page: number) => setQuery((old) => ({ ...old, page })),
    reload: useCallback(() => setVersion((old) => old + 1), []),
  };
};
