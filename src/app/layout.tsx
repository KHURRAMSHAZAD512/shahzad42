import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VIP Portfolio",
  description: "A modern and elegant portfolio built with Next.js 15",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <nav className="sticky top-0 z-50 bg-gradient-to-r from-indigo-700 to-blue-600 text-white shadow-lg">
          <div className="max-w-6xl mx-auto flex justify-between items-center p-5">
            <h1 className="text-2xl font-extrabold">💎 VIP Portfolio</h1>
            <div className="space-x-6 text-lg font-medium">
              <Link href="/" className="nav-link">Home</Link>
              <Link href="/about" className="nav-link">About</Link>
              <Link href="/contact" className="nav-link">Contact</Link>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto p-10">{children}</main>
      </body>
    </html>
  );
}
