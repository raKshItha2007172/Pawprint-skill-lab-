"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/records", label: "Records" },
  { href: "/report", label: "AI report" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-moss-900 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold tracking-tight">
          Pawprint <span className="text-saffron-400">Mysuru</span>
        </Link>
        <button className="rounded p-2 md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-14 flex-col gap-1 bg-moss-900 px-4 pb-3 md:static md:flex md:flex-row md:p-0`}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-3 py-2 text-sm ${pathname === l.href ? "bg-white/15 font-semibold" : "hover:bg-white/10"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
