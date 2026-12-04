import LikeButton from "@/components/LikeButton";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="py-20 text-center">
      <Button variant="primary">Buy Now</Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="danger" size="lg">
        Delete
      </Button>
      <Button variant="outline" size="sm">
        View Details
      </Button>
      <Button disabled variant="primary">
        Unavailable
      </Button>

      <Badge>
        New Product
      </Badge>

      <Badge variant="success">
        In Stock
      </Badge>

      <Badge variant="danger">
        Out of Stock
      </Badge>

      <Badge variant="warning">
        Limited Stock
      </Badge>

      <span className="rounded-full bg-blue-500/20 px-4 py-2 text-blue-400">
        Next.js Full-stack Application
      </span>

      <h1 className="mt-8 text-5xl font-bold">
        Discover the Future of Technology
      </h1>

      <p className="mx-auto mt-5 max-w-xl text-slate-400">
        Explore laptops , smartphones , accessories and the latest technology
        products.
      </p>

      <Link
        href="/products"
        className="mt-8 inline-block rounded-xl bg-blue-600 px-8 py-4 font-semibold"
      >
        Explore Products
      </Link>

      <div className="mt-12 flex justify-center gap-5">
        <Link href="/csr">CSR</Link>
        <Link href="/ssr">SSR</Link>
        <Link href="/ssg">SSG</Link>
        <Link href="/isr">ISR</Link>
      </div>
    </section>
  );
}
