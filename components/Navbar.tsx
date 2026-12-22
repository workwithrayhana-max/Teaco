"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import WhatsAppIcon from "./WhatsAppIcon";
import { NAV_LINKS, WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/lib/config";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const wholesaleHref = getWhatsAppUrl(WHATSAPP_MESSAGES.wholesalePrice);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#741F24]/10 shadow-sm"
          : "bg-[#FFFDF9]/90 backdrop-blur-sm border-b border-[#741F24]/8"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#D9A34A]"
          aria-label="Fico Tea Home"
        >
          <BrandLogo variant="dark" size="sm" />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-[#29201E] transition-colors duration-200 hover:text-[#741F24] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#D9A34A] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Primary CTA & Mobile Controls */}
        <div className="flex items-center gap-2.5">
          <a
            href={wholesaleHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#D9A34A] px-5 py-2.5 text-sm font-semibold text-[#481619] shadow-sm transition-all duration-200 hover:bg-[#e1b15e] hover:shadow-md active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Get Wholesale Price</span>
          </a>

          {/* Compact Mobile WhatsApp quick access */}
          <a
            href={wholesaleHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get Wholesale Price on WhatsApp"
            className="inline-flex sm:hidden items-center gap-1.5 rounded-full bg-[#D9A34A] px-3.5 py-2 text-xs font-semibold text-[#481619] shadow-sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Wholesale</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-[#741F24]/15 bg-[#F8F0E5] text-[#481619] transition-colors hover:bg-[#741F24] hover:text-[#FFFDF9]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out border-t border-[#741F24]/10 bg-[#FFFDF9] ${
          menuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0 border-t-0"
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-4 py-3 text-base font-medium text-[#29201E] transition-colors hover:bg-[#F8F0E5] hover:text-[#741F24]"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-3 pt-3 border-t border-[#741F24]/10">
            <a
              href={wholesaleHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D9A34A] px-5 py-3.5 text-sm font-semibold text-[#481619] shadow-sm transition-colors hover:bg-[#e1b15e]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Get Wholesale Price</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
