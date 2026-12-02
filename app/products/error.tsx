"use client";

import Link from "next/link";

interface ErrorProps {
    error: Error & {
        digest?: string;
    };
    reset: () => void;
}

export default function ProductsError({
    error,
    reset,
}: ErrorProps) {
    return (
        <div className="rounded-2xl border border-red-500/30
                        bg-slate-800 p-10 text-center">

            <h1 className="text-3xl font-bold text-red-400">
                Something went wrong!
            </h1>

            <p className="my-5 text-slate-400">
                We could not load the requested content.
            </p>

            {error.digest && (
                <p className="mb-4 text-sm text-slate-500">
                    Reference: {error.digest}
                </p>
            )}

            <div className="flex flex-wrap justify-center gap-4">
                <button
                    onClick={() => reset()}
                    className="rounded-lg bg-red-600 px-5 py-3"
                >
                    Try Again
                </button>

                <Link
                    href="/"
                    className="rounded-lg bg-slate-700 px-5 py-3"
                >
                    Go Home
                </Link>
            </div>

        </div>
    );
}