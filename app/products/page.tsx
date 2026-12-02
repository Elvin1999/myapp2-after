import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

type QueryValue = string | string[] | undefined;

interface PageProps {
    searchParams: Promise<{
        category?: QueryValue;
        search?: QueryValue;
        sort?: QueryValue;
    }>;
}

function getValue(value: QueryValue) {
    return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function ProductsPage({
    searchParams,
}: PageProps) {
    const query = await searchParams;

    const category = getValue(query.category);
    const search = getValue(query.search);
    const sort = getValue(query.sort);

    let filteredProducts = products.filter(product => {
        const matchesCategory =
            !category || product.category === category;

        const matchesSearch =
            product.name
                .toLowerCase()
                .includes(search.toLowerCase());

        return matchesCategory && matchesSearch;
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
                className="mb-6 flex flex-wrap gap-3 text-white"
            >
                <input
                    type="hidden"
                    name="category"
                    value={category}
                />

                <input
                    type="text"
                    name="search"
                    defaultValue={search}
                    placeholder="Search products..."
                    className="rounded-lg bg-slate-800 p-3"
                />

                <select
                    name="sort"
                    defaultValue={sort}
                    className="rounded-lg bg-slate-800 p-3"
                >
                    <option value="">Default</option>
                    <option value="price-asc">
                        Price: Low to High
                    </option>
                    <option value="price-desc">
                        Price: High to Low
                    </option>
                </select>

                <button className="rounded-lg bg-blue-600 px-5">
                    Apply
                </button>
            </form>

            <p className="mb-5 text-slate-400">
                {filteredProducts.length} products found
            </p>

            {filteredProducts.length === 0 ? (
                <p>No products found.</p>
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}