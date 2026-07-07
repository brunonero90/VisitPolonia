"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { useScrollPosition } from "@/hooks/use-scroll-position";
import {
  getMobileMenuButtonLabel,
  MOBILE_NAV_ID,
  shouldCloseMobileMenuOnKey,
} from "@/lib/mobile-navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#destinazioni", label: "Destinazioni" },
  { href: "/trip-designer", label: "Pianifica il viaggio" },
  { href: "/flights", label: "Voli" },
  { href: "#destinazioni", label: "Guide" },
  { href: "#esperienze", label: "Esperienze" },
  { href: "/blog", label: "Blog" },
  { href: "/chi-siamo", label: "Chi siamo" },
];

export function Navbar() {
  const scrolled = useScrollPosition(40);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  const closeMobileMenu = useCallback((restoreFocus = false) => {
    setMobileOpen(false);
    if (restoreFocus) {
      window.setTimeout(() => {
        mobileButtonRef.current?.focus({ preventScroll: true });
      }, 0);
    }
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (!shouldCloseMobileMenuOnKey(event.key)) return;
      event.preventDefault();
      closeMobileMenu(true);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeMobileMenu, mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-white/95 shadow-premium backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-18 sm:px-6 lg:px-8"
        aria-label="Navigazione principale"
      >
        <Link
          href="/"
          className={cn(
            "font-heading text-xl font-semibold tracking-tight transition-colors",
            scrolled ? "text-charcoal" : "text-white"
          )}
        >
          Visit<span className="text-polish-red">Polonia</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-black/5",
                  scrolled
                    ? "text-charcoal/80 hover:text-charcoal"
                    : "text-white/90 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="#scopri-polonia"
            className={cn(
              buttonVariants(),
              "h-9 rounded-full px-5 font-medium transition-all",
              scrolled
                ? "bg-charcoal text-white hover:bg-charcoal/90"
                : "bg-white text-charcoal hover:bg-white/90"
            )}
          >
            Cerca il tuo viaggio
          </Link>
        </div>

        <button
          ref={mobileButtonRef}
          type="button"
          className={cn(
            "rounded-lg p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 lg:hidden",
            scrolled ? "text-charcoal" : "text-white"
          )}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={getMobileMenuButtonLabel(mobileOpen)}
          aria-controls={MOBILE_NAV_ID}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id={MOBILE_NAV_ID}
            aria-label="Navigazione mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-white lg:hidden"
          >
            <ul className="flex flex-col gap-1 p-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-lg px-4 py-3 text-sm font-medium text-charcoal hover:bg-muted"
                    onClick={() => closeMobileMenu()}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="#scopri-polonia"
                  onClick={() => closeMobileMenu()}
                  className={cn(
                    buttonVariants(),
                    "flex w-full h-9 items-center justify-center rounded-full bg-charcoal text-white hover:bg-charcoal/90"
                  )}
                >
                  Cerca il tuo viaggio
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
