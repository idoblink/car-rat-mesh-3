"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "home" },
  { href: "/services", label: "services" },
  { href: "/contact", label: "contact & map" },
  { href: "/book", label: "book now" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-enter fixed top-0 left-0 right-0 z-50 bg-cream/85 backdrop-blur-md border-b border-stone-light/20">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-[4.5rem]">
        {/* wordmark */}
        <Link href="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
          <span className="font-serif text-2xl italic tracking-tight text-charcoal group-hover:text-amber transition-colors duration-300">
            Car Rat Protection Bangalore
          </span>
        </Link>

        {/* desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-[0.8rem] lowercase tracking-widest link-hover transition-colors duration-200 ${
                pathname === l.href ? "text-charcoal font-medium" : "text-stone hover:text-charcoal"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a href="tel:08618345804" className="pill pill--amber text-[0.65rem]">
            ✆ 086183 45804
          </a>
        </nav>

        {/* mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-[5px] w-7 p-0 bg-transparent border-none cursor-pointer"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-[2px] w-full bg-charcoal transition-all duration-300 origin-center ${
              open ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-full bg-charcoal transition-all duration-300 ${
              open ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-full bg-charcoal transition-all duration-300 origin-center ${
              open ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>
      </div>

      {/* mobile menu */}
      <nav
        className={`md:hidden bg-cream/95 backdrop-blur-md border-t border-stone-light/20 px-5 overflow-hidden transition-all duration-400 ease-out ${
          open ? "max-h-80 pb-6 pt-5 opacity-100" : "max-h-0 py-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-5">
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`text-xl lowercase tracking-wide transition-all duration-300 ${
                open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
              } ${pathname === l.href ? "text-charcoal font-medium" : "text-stone"}`}
              style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
            >
              {l.label}
            </Link>
          ))}
          <a href="tel:08618345804" className="pill pill--amber w-fit text-[0.65rem] mt-1">
            ✆ 086183 45804
          </a>
        </div>
      </nav>
    </header>
  );
}
