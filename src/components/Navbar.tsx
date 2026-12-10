"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { SiteContent } from "@/data/content";
import { CloseIcon, MenuIcon } from "./Icons";

interface NavbarProps {
  brand: SiteContent["brand"];
  navLinks: SiteContent["navLinks"];
}

export function Navbar({ brand, navLinks }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const focusInsideDrawer = drawerRef.current?.contains(
          document.activeElement
        );
        setMenuOpen(false);
        if (focusInsideDrawer) {
          requestAnimationFrame(() => toggleBtnRef.current?.focus());
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="navbar-init sticky top-0 z-40 h-16 md:h-[72px] pt-[env(safe-area-inset-top,0px)]">
      {/* Background surface shrinks visually past 80px using transform/color only (0 CLS) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-full origin-top transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] border-b ${
          scrolled
            ? "bg-deep-maroon/92 backdrop-blur-lg border-outline-gold/30 md:scale-y-[0.9] shadow-lg"
            : "bg-hero-dark/95 backdrop-blur-md border-outline-gold/15 scale-y-100"
        }`}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-gold focus:outline-none focus:ring-2 focus:ring-warm-cream"
      >
        Skip to main content
      </a>

      <div
        className={`relative z-10 max-w-7xl mx-auto px-5 md:px-8 lg:px-16 h-full flex items-center justify-between gap-4 lg:gap-8 transition-transform duration-300 ease-out ${
          scrolled ? "md:-translate-y-[3px]" : "translate-y-0"
        }`}
      >
        <a
          href="#hero"
          className="flex items-center gap-2.5 lg:gap-3 shrink-0 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold rounded-full pr-2"
        >
          <Image
            src={brand.emblemSrc}
            alt={brand.emblemAlt}
            width={40}
            height={40}
            priority
            className="h-9 w-9 lg:h-10 lg:w-10 rounded-full object-cover shrink-0"
          />
          <span className="font-headline text-xl lg:text-[22px] font-medium text-on-hero-dark tracking-tight">
            {brand.name}
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-5 lg:gap-8"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-sm font-medium tracking-[0.2px] text-muted-cream hover:text-gold transition-colors duration-150 min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold rounded-md px-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#contact"
            className="btn-gold inline-flex items-center justify-center rounded-full bg-gold text-on-gold px-5 lg:px-6 min-h-[44px] font-label text-sm font-medium tracking-[0.2px] shadow-sm transition-[transform,opacity] duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold focus-visible:ring-offset-2 focus-visible:ring-offset-hero-dark whitespace-nowrap"
          >
            Book a free demo
          </a>
        </div>

        <button
          ref={toggleBtnRef}
          id="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex h-12 w-12 items-center justify-center rounded-full text-on-hero-dark hover:bg-surface-maroon-container active:scale-95 transition-[transform,background-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold"
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Collapsible Mobile Drawer */}
      <nav
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        className={`${
          menuOpen ? "flex" : "hidden"
        } relative z-10 md:hidden border-t border-outline-gold/15 bg-hero-dark px-5 py-4 flex-col gap-1`}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="font-label text-base font-medium text-on-hero-dark min-h-[48px] inline-flex items-center rounded-lg px-2 active:bg-surface-maroon-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="mt-2 inline-flex items-center justify-center rounded-full bg-gold text-on-gold min-h-[48px] px-6 font-label text-sm font-semibold active:scale-[0.98] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold"
        >
          Book a free demo
        </a>
      </nav>
    </header>
  );
}
