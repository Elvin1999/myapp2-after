"use client";

import ApiProductCard from "@/components/ApiProductCard";
import ProductSkeleton from "@/components/ProductSkeleton";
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
    <section className="space-y-8 text-white min-w-5xl">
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
      {error && (
        <div className="rounded-xl border border-red-500 bg-red-500/10 p-5">
          <p className="text-red-400">{error.message}</p>

          <button
            className="mt-3 rounded-lg bg-red-600 px-4 py-2"
            onClick={() => {
              void mutate().catch(() => {});
            }}
          >
            Try Again
          </button>
        </div>
      )}

      {isLoading && !data && !error ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: PAGE_SIZE }, (_, index) => (
            <ProductSkeleton key={index} />
          ))}
        </div>
      ) : data ? (
        data.products.length == 0 ? (
          <div className="rounded-xl bg-slate-800 p-12 text-center text-white">
            <h2 className="text-2xl font-bold">No Products Found</h2>

            <p className="mt-2 text-slate-400">Try another search term</p>
          </div>
        ) : (
          <div
            className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 
            xl:grid-cols-4 ${isValidating ? "opacity-70" : ""}`}
          >
            {data.products.map((product) => (
              <ApiProductCard key={product.id} product={product} />
            ))}
          </div>
        )
      ) : null}

      {totalPages > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-4 ">
          <button
            className="rounded-lg bg-slate-700 px-5 py-3 disabled:opacity-40"
            onClick={() => {
              setPage((prev) => Math.max(1, prev - 1));
            }}
            disabled={page === 1 || isValidating || searchPending}
          >
            Previous
          </button>

          <span className="bg-slate-900">
            Page {page} of {totalPages}
          </span>

          <button
            className="rounded-lg bg-slate-700 px-5 py-3 disabled:opacity-40"
            onClick={() => {
              setPage((prev) => prev + 1);
            }}
            disabled={page >= totalPages || isValidating || searchPending}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}
