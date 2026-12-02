import Link from "next/link";
import type { Product } from "@/lib/products";
import LikeButton from "./LikeButton";

interface Props {
    product: Product;
}

export default function ProductCard({ product }: Props) {
    return (
        <article className="rounded-2xl bg-slate-800 p-5">

            <Link href={`/products/${product.id}`}>
                <div className="flex h-36 items-center justify-center
                                rounded-xl bg-slate-700 text-6xl">
                    {product.icon}
                </div>
            </Link>

            <p className="mt-4 text-sm text-blue-400">
                {product.category}
            </p>

            <h2 className="mt-2 text-xl font-bold text-white">
                {product.name}
            </h2>

            <p className="mt-3 text-2xl font-bold text-white">
                ${product.price}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
                <Link
                    href={`/products/${product.id}`}
                    className="rounded-lg bg-blue-600 px-4 py-2"
                >
                    View Details
                </Link>

                <LikeButton />
            </div>

        </article>
    );
}