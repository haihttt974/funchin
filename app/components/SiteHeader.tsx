import Link from "next/link";
import { navItems, person } from "../data/brand";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/[0.06] bg-[#fbf7f0]/82 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-[#1b1714]"
        >
          {person.shortName}
        </Link>
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[#514942] transition hover:text-[#b3342d]"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <Link
          href="/contact"
          className="inline-flex h-9 items-center justify-center rounded-full bg-[#1b1714] px-4 text-sm font-medium text-white transition hover:bg-[#b3342d]"
        >
          Book
        </Link>
      </nav>
    </header>
  );
}
