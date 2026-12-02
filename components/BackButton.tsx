"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="rounded-lg text-white bg-slate-700 px-4 py-2"
    >
      + Go Back
    </button>
  );
}
