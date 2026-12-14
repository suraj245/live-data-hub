"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Crypto", href: "/crypto" },
  { label: "Weather", href: "/weather" },
  { label: "Currency", href: "/currency" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const pathname = usePathname();
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Keep navbar visible near the top
      if (currentScrollY < 80) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current + 5) {
        // Scrolling down
        setIsVisible(false);
        setIsOpen(false);
      } else if (currentScrollY < lastScrollY.current - 5) {
        // Scrolling up
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed left-[10px] right-[10px] top-[10px] z-50 overflow-hidden rounded-2xl border border-blue-400/20 bg-[#071a36] text-white shadow-xl shadow-blue-950/40 transition-transform duration-300 ease-in-out ${
        isVisible ? "translate-y-0" : "-translate-y-[calc(100%+20px)]"
      }`}
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-24 -top-28 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -left-20 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl" />

      <nav className="relative z-10 mx-auto max-w-7xl px-5">
        <div className="flex h-[60px] items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3"
          >
            <Image
              src="/images/logo.jpg"
              alt="Live Data Hub logo"
              width={40}
              height={40}
              className="rounded-lg object-contain"
            />

            <span className="text-xl font-bold tracking-tight">
              Live<span className="text-cyan-400">Data</span>Hub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-blue-600/15 text-cyan-400"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}

                  {isActive && (
                    <span className="mx-auto mt-1 block h-0.5 w-5 rounded-full bg-cyan-400" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg border border-blue-400/20 bg-blue-500/10 p-2 text-white transition hover:bg-blue-500/20 md:hidden"
          >
            {isOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="border-t border-blue-400/10 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`rounded-lg px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-blue-600/20 text-cyan-400"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
