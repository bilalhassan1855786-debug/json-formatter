"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    
    { href: "/json/compare", label: "Compare" },
    { href: "/json/examples", label: "Examples" },
  ];

  const linkClass = (href: string) =>
    `px-4 py-2 rounded-md transition ${
      pathname === href
        ? "bg-blue-700 text-white"
        : "text-blue-200 hover:bg-blue-800/60 hover:text-white"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-[#0b1c2d]/95 backdrop-blur border-b border-blue-900">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-400 tracking-wide">
          DevTools UI
        </div>

        {/* Center Links (Desktop) */}
        <div className="hidden md:flex gap-4">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right CTA */}
        <div className="hidden md:block">
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-white">
            Docs
          </button>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden text-blue-300"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Slide Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-[#0b1c2d] border-l border-blue-900 transform transition-transform duration-300 md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex justify-between items-center border-b border-blue-900">
          <span className="text-blue-400 font-bold">Menu</span>
          <button onClick={() => setOpen(false)} className="text-blue-300">
            ✕
          </button>
        </div>

        <div className="flex flex-col gap-3 p-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={linkClass(l.href)}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}