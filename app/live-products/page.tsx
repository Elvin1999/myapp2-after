"use client";

import useDebounce from "@/hooks/useDebounce";
import useProducts from "@/hooks/useProducts";
import { useState } from "react";

const PAGE_SIZE = 12;

export default function LiveProductsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 500);

  const { data, error, isLoading, isValidating, mutate } = useProducts(
    debouncedSearch,
    page,
    PAGE_SIZE,
  );
  /*
SEARCH
a
aa
aaa
aaaa
aaaaa

DEBOUNCED
aaaaa

*/
  const totalPages = Math.ceil((data?.total ?? 0) / PAGE_SIZE);

  const searchPending = search !== debouncedSearch;

  function handleSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  return (
    <section className="space-y-8 text-white">
      <div>
        <h1 className="text-4xl font-bold">Live Products</h1>

        <p className="mt-2 text-slate-400">Client-side fetching with SWR</p>
      </div>

      <div className="flex flex-wrap gap-4">
        <input
          value={search}
          onChange={(event) => {
            handleSearch(event.target.value);
          }}
          placeholder="Search products ..."
          className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-800 p-4"
        />

        <button
          onClick={() => {
            void mutate().catch(() => {
              //Xeta SWR state-de gosterilir
            });
          }}
          disabled={isValidating}
          className="rounded-xl bg-blue-600 px-6 py-3
          disabled:opacity-50"
        >
          {isValidating ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between">
        <p className="text-slate-400">{data?.total ?? 0} products found</p>

        {(searchPending || isValidating) && (
          <span className="text-sm text-blue-400">Updating results...</span>
        )}
      </div>
    </section>
  );
}
