import Link from "next/link";

import LikeButton from "@/components/LikeButton";
import { Product } from "@/app/types/product";

interface Props {
    product: Product;
}

export default function ApiProductCard({
    product,
}: Props) {
    return (
        <article className="flex h-full flex-col overflow-hidden
                            rounded-2xl border border-slate-700
                            bg-slate-800">

            <Link href={`/products/${product.id}`}>
                {/* next/image mövzusunu sonrakı dərsdə keçəcəyik */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    width={300}
                    height={225}
                    loading="lazy"
                    className="aspect-[4/3] w-full bg-white
                               object-contain"
                />
            </Link>

            <div className="flex flex-1 flex-col p-5 text-white">

                <p className="text-sm text-blue-400">
                    {product.category}
                </p>

                <h2 className="mt-2 text-xl font-bold">
                    {product.title}
                </h2>

                <p className="mt-2 text-yellow-400">
                    ★ {product.rating}
                </p>

                <p className="mt-3 line-clamp-2 text-sm text-slate-400">
                    {product.description}
                </p>

                <div className="mt-auto pt-5">
                    <p className="text-2xl font-bold">
                        ${product.price.toFixed(2)}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3">

                        <Link
                            href={`/products/${product.id}`}
                            className="rounded-lg bg-blue-600 px-4 py-2"
                        >
                            View Details
                        </Link>

                        <LikeButton />

                    </div>
                </div>

            </div>
        </article>
    );
}