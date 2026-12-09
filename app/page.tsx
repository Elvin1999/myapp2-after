import { getProducts } from "@/lib/api/products";
import ApiProductCard from "@/components/ApiProductCard";

export default async function HomePage() {
    const { products } = await getProducts(3);

    return (
        <section>
            <h1 className="mb-8 text-4xl font-bold">
                Featured Products
            </h1>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {products.map(product => (
                    <ApiProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>
        </section>
    );
}