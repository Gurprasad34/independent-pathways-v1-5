"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["About", "/about"],
  ["Services", "/services"],
  ["NHTD Waiver", "/nhtd-waiver"],
  ["Careers", "/careers"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-navy py-2 text-center text-xs text-white">
        Compassionate support for independent community living
      </div>
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="container-site flex h-20 items-center justify-between">
          <Link href="/" className="font-bold text-navy">
            <span className="block text-xl">MSG Home Services</span>
            <span className="text-xs font-medium text-green">NHTD WAIVER SERVICES</span>
          </Link>
          <nav className="hidden items-center gap-7 md:flex">
            {links.map(([name, href]) => (
              <Link key={href} href={href} className="font-medium text-slate-700 hover:text-blue">
                {name}
              </Link>
            ))}
            <Link href="/contact" className="btn-primary">Get Started</Link>
          </nav>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="border-t bg-white p-5 md:hidden">
            {links.map(([name, href]) => (
              <Link onClick={() => setOpen(false)} key={href} href={href} className="block border-b py-3 font-medium">
                {name}
              </Link>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
