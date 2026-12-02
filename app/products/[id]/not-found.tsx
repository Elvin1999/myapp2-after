import Link from "next/link";

export default function ProductNotFound() {
    return (
        <div className="py-20 text-center">

            <p className="text-7xl">📦</p>

            <h1 className="mt-5 text-3xl font-bold">
                Product Not Found
            </h1>

            <p className="my-5 text-slate-400">
                This product does not exist or has been removed.
            </p>

            <Link
                href="/products"
                className="rounded-lg bg-blue-600 px-6 py-3"
            >
                Back to Products
            </Link>
        </div>
    );
}
 