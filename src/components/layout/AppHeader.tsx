import Link from "next/link";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1f2a24]/95 text-[#f3efe4] backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/products" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c5b48a] font-serif text-[11px] font-bold text-[#1f2a24] transition-transform duration-200 group-hover:scale-105">
            IFG
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-lg tracking-tight">
              Indonesia Finance Group
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#c5b48a]">
              Inventory portal
            </span>
          </span>
        </Link>
        <nav className="flex items-center gap-2 text-sm">
          <Link
            href="/products"
            className="rounded-full px-4 py-2 text-[#f3efe4]/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            Directory
          </Link>
          <Link
            href="/products/new"
            className="rounded-full bg-[#c5b48a] px-4 py-2 font-medium text-[#1f2a24] shadow-sm transition-all hover:bg-[#d4c6a0] hover:shadow"
          >
            New product
          </Link>
        </nav>
      </div>
    </header>
  );
}
