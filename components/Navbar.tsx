"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { title: "Home", href: "/" },
  { title: "Products", href: "/products" },
  { title: "Tasks", href: "/tasks" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
  { title: "Live Products", href: "/live-products" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="border-b border-slate-700 bg-slate-900">
      <div
        className="mx-auto flex max-w-6xl flex-wrap
       items-center justify-between gap-4 p-5"
      >
        <Link href="/" className="text-2xl font-bold text-blue-400">
          TechStore
        </Link>

        <div className="flex flex-wrap gap-5 text-blue-400">
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href + "/"));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-4 py-2 ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                {link.title}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
