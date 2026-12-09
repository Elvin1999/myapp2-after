import Link from "next/link";
import { notFound } from "next/navigation";

import { getProductById } from "@/lib/api/products";
// import ProductReviews from "@/components/ProductReviews";
import LikeButton from "@/components/LikeButton";

interface Props {
    params: Promise<{
        id: string;
    }>;
}

export default async function ProductDetailPage({
    params,
}: Props) {
    const { id } = await params;

    const product = await getProductById(id);

    if (!product) {
        notFound();
    }

    return (
        <section className="space-y-8">

            <Link href="/products" className="text-blue-400">
                ← Back to Products
            </Link>

            <div className="grid gap-8 lg:grid-cols-2">

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    width={600}
                    height={450}
                    className="w-full rounded-2xl bg-white
                               object-contain"
                />

                <div>
                    <p className="text-blue-400">
                        {product.category}
                    </p>

                    <h1 className="mt-3 text-4xl font-bold">
                        {product.title}
                    </h1>

                    <p className="mt-4 text-yellow-400">
                        ★ {product.rating} / 5
                    </p>

                    <p className="mt-5 text-3xl font-bold">
                        ${product.price.toFixed(2)}
                    </p>

                    <p className="my-6 text-slate-400">
                        {product.description}
                    </p>

                    <p className="mb-5">
                        Stock: {product.stock}
                    </p>

                    <LikeButton />
                </div>

            </div>

            {/* <ProductReviews key={product.id} /> */}

        </section>
    );
}