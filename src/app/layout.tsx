import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { AppHeader } from "@/components/layout/AppHeader";
import { Providers } from "@/app/providers";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Indonesia Finance Group · Product & Inventory Portal",
  description:
    "High-performance inventory directory with DummyJSON, RTK Query, and a multi-step product wizard.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#f6f1e8] font-sans text-stone-800">
        <Providers>
          <AppHeader />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
