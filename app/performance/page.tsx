import { connection } from "next/server";

function delay(ms: number): Promise<void> {
    return new Promise(resolve =>
        setTimeout(resolve, ms)
    );
}

async function getProducts() {
    await delay(2000);
    return ["Laptop", "Phone"];
}

async function getCategories() {
    await delay(1000);
    return ["Technology", "Accessories"];
}

async function getUsers() {
    await delay(3000);
    return ["John", "Alice"];
}

export default async function PerformancePage({
    searchParams,
}: {
    searchParams: Promise<{ mode?: string }>;
}) {
    await connection();

    const { mode } = await searchParams;
    const isParallel = mode === "parallel";

    const start = performance.now();

    if (isParallel) {
        await Promise.all([
            getProducts(),
            getCategories(),
            getUsers(),
        ]);
    } else {
        await getProducts();
        await getCategories();
        await getUsers();
    }

    const duration = performance.now() - start;

    return (
        <section className="rounded-xl bg-slate-800 p-8">
            <h1 className="text-3xl font-bold">
                {isParallel ? "Parallel" : "Sequential"}
            </h1>

            <p className="mt-5 text-4xl text-blue-400">
                {(duration / 1000).toFixed(2)} seconds
            </p>
        </section>
    );
}