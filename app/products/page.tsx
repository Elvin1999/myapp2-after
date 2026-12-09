import ApiProductCard from "@/components/ApiProductCard";
import { getProducts } from "@/lib/api/products";

type QueryValue = string | string[] | undefined;

interface PageProps {
    searchParams: Promise<{
        search?: QueryValue;
        category?: QueryValue;
        sort?: QueryValue;
    }>;
}

function getValue(value: QueryValue): string {
    return Array.isArray(value)
        ? value[0] ?? ""
        : value ?? "";
}

export default async function ProductsPage({
    searchParams,
}: PageProps) {
    const query = await searchParams;

    const search = getValue(query.search);
    const category = getValue(query.category);
    const sort = getValue(query.sort);

    // limit=0 bütün məhsulları əldə edir.
    const data = await getProducts(0);

    const filteredProducts = data.products.filter(product => {
        const matchesSearch = product.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            !category || product.category === category;

        return matchesSearch && matchesCategory;
    });

    if (sort === "price-asc") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-desc") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    return (
        <section>
            <h1 className="mb-6 text-4xl font-bold">
                Products
            </h1>

            <form
                action="/products"
                method="GET"
                className="mb-6 flex flex-wrap gap-3"
            >
                <input
                    type="hidden"
                    name="category"
                    value={category}
                />

                <input
                    name="search"
                    defaultValue={search}
                    placeholder="Search products..."
                    className="min-w-0 flex-1 rounded-lg
                               bg-slate-200 p-3"
                />

                <select
                    name="sort"
                    defaultValue={sort}
                    className="rounded-lg bg-slate-200 p-3"
                >
                    <option value="">Default</option>

                    <option value="price-asc">
                        Price: Low to High
                    </option>

                    <option value="price-desc">
                        Price: High to Low
                    </option>
                </select>

                <button className="rounded-lg bg-blue-600 px-5 py-3">
                    Apply
                </button>
            </form>

            <p className="mb-5 text-slate-400">
                {filteredProducts.length} products found
            </p>

            {filteredProducts.length === 0 ? (
                <div className="rounded-xl bg-slate-800 p-10 text-center">
                    No products found.
                </div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2
                                xl:grid-cols-3">

                    {filteredProducts.map(product => (
                        <ApiProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}

                </div>
            )}
        </section>
    );
}