import BackButton from "@/components/BackButton";
import LikeButton from "@/components/LikeButton";
import { getProductById } from "@/lib/products";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;

  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <BackButton />

        <Link href="/products" className="text-blue-400">
          All Products
        </Link>
      </div>

      <div className="flex flex-wrap gap-2 text-slate-400">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/products">Products</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex min-h-64 items-center justify-center rounded-2xl bg-slate-800 text-9xl">
          {product.icon}
        </div>

        <div>
          <p className="text-blue-400">{product.category}</p>

          <h1 className="mt-3 text-4xl font-bold">{product.name}</h1>

          <p className="mt-5 text-3xl font-bold">${product.price}</p>

          <p className="my-6 text-slate-400">{product.description}</p>

          <LikeButton />
        </div>
      </div>
    </section>
  );
}
