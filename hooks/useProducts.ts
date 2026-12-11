"use client";

import { ProductsResponse } from "@/app/types/product";
import { fetcher } from "@/lib/api/client-fetcher";
import useSWR from "swr";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function useProducts(search: string, page: number, limit = 12) {
  const skip = (page - 1) * limit;

  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });

  search = search.trim();
  const endpoint = search ? "/products/search" : "/products";

  if (search) {
    params.set("q", search);
  }

  const key = `${API_URL}${endpoint}?${params.toString()}`;

  return useSWR<ProductsResponse, Error>(key, fetcher<ProductsResponse>, {
    keepPreviousData: true,
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    dedupingInterval: 2000,
    errorRetryCount: 2,
  });
}
