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
    <section className="space-y-8">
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
          placeholder=""
        />
      </div>
    </section>
  );
}
