import type { ReactNode } from "react";
import Link from "next/link";
import { getCategories } from "@/lib/api/products";

export default async function ProductsLayout({
    children,
}: {
    children: ReactNode;
}) {
    const categories = await getCategories();

    return (
        <div className="grid gap-6 md:grid-cols-[220px_1fr]">

            <aside className="rounded-xl bg-slate-800 p-5">

                <h2 className="mb-5 text-xl font-bold text-white">
                    Categories
                </h2>

                <div className="flex flex-col gap-3">

                    <Link
                        href="/products"
                        className="text-white"
                    >
                        All Products
                    </Link>

                    {categories.map(category => (
                        <Link
                            key={category}
                            href={{
                                pathname: "/products",
                                query: { category },
                            }}
                            className="capitalize hover:text-blue-400 text-white"
                        >
                            {category.replaceAll("-", " ")}
                        </Link>
                    ))}

                </div>

            </aside>

            <div className="min-w-0">
                {children}
            </div>

        </div>
    );
}