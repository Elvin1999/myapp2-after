import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TechStore",
  description: "Modern technology marketplace",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />

        <main className="mx-auto min-h-screen max-w-6xl p-6">{children}</main>

        <footer className="border-t border-slate-700 p-6 text-center">
          TechStore - All rights reserved.
        </footer>

        <h1 id="title" className="text-center text-white">Hello World</h1>
        <h1 id="title" className="text-center text-white">Hello World</h1>
        <h1 id="title" className="text-center text-white">Hello World</h1>

        <h1 className=""></h1>
      </body>
    </html>
  );
}
