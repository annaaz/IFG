import Link from "next/link";

export function AppHeader() {
  return (
    <header className="border-b border-stone-800/10 bg-[#1f2a24] text-[#f3efe4]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/products" className="flex items-baseline gap-2">
          <span className="font-serif text-xl tracking-tight">Northstock</span>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-[#c5b48a] sm:inline">
            Inventory
          </span>
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <Link
            href="/products"
            className="rounded-full px-3 py-1.5 text-[#f3efe4]/80 transition hover:bg-white/10 hover:text-white"
          >
            Directory
          </Link>
          <Link
            href="/products/new"
            className="rounded-full bg-[#c5b48a] px-4 py-1.5 font-medium text-[#1f2a24] transition hover:bg-[#d4c6a0]"
          >
            New product
          </Link>
        </nav>
      </div>
    </header>
  );
}
