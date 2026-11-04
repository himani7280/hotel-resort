"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BRAND, NAV_LINKS, VARIANTS } from "@/data/data";
import { useIntroDone } from "@/data/data";
import { Logo } from "./Logo";
import { Sparkles } from "./BgFx";
import { PhoneIcon, MailIcon } from "@/lib/icons";
import { sharedContent as shared } from "@/data/data";

const { navbar } = shared;

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const done = useIntroDone();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const isHome = pathname === "/";
  const logoSize = isHome && !scrolled ? "xl" : "lg";

  return (
    <>
      <motion.header
        variants={VARIANTS.navbar}
        initial="hidden"
        animate={done ? "show" : undefined}
        transition={{ duration: 0.8, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "bg-[#09251b]/90 shadow-2xl shadow-black/25 ring-1 ring-white/10 backdrop-blur-xl"
            : "bg-black/20 backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-500 sm:px-6 lg:px-8 ${
            scrolled || open ? "py-2" : isHome ? "py-3 sm:py-4" : "py-2.5 sm:py-3"
          }`}
        >
          {/* Left: Brand Logo */}
          <div className="flex items-center justify-start shrink-0">
            <Link
              href="/"
              aria-label={navbar.homeAriaLabel}
              onClick={() => setOpen(false)}
              className="shrink-0 transition-all duration-500"
            >
              <Logo light size={logoSize} />
            </Link>
          </div>

          {/* Center: Navigation Menu */}
          <nav className="hidden items-center justify-center gap-0.5 xl:gap-1.5 lg:flex shrink-0 mx-auto px-1 xl:px-2" aria-label="Main">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`relative px-2 py-1.5 text-xs xl:px-3.5 xl:py-2 xl:text-sm font-extrabold uppercase tracking-[0.1em] xl:tracking-[0.16em] whitespace-nowrap drop-shadow-sm transition-colors ${
                  isActive(link.href) ? "text-[#c59b4b]" : "text-white hover:text-[#c59b4b]"
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#c59b4b]"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right: Enquire Now CTA & Mobile Hamburger Toggle */}
          <div className="flex items-center justify-end gap-2 xl:gap-3 shrink-0">
            {/* Hidden below 768px (md) */}
            <div className="hidden md:block shrink-0">
              <Link href={navbar.cta.href} className="relative z-1 inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-bold tracking-[0.12em] xl:tracking-[0.16em] uppercase whitespace-nowrap shrink-0 transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! shadow-[0_10px_28px_-8px_rgba(198,155,89,0.55)] hover:shadow-[0_16px_36px_-6px_rgba(198,155,89,0.75)] hover:bg-[position:right_center] px-4! py-2! text-xs! xl:px-6! xl:py-2.5! xl:text-sm!">
                {navbar.cta.label}
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white lg:hidden"
            >
              <span className={`absolute h-0.5 w-5 bg-current transition-transform ${open ? "rotate-45" : "-translate-y-1.5"}`} />
              <span className={`absolute h-0.5 w-5 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute h-0.5 w-5 bg-current transition-transform ${open ? "-rotate-45" : "translate-y-1.5"}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop blur overlay */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/75 backdrop-blur-md lg:hidden"
            />

            {/* Luxury Sanctuary Slide-In Drawer (Opens on Left Side) */}
            <motion.nav
              key="mobile-drawer"
              aria-label="Mobile Navigation"
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="fixed top-3 right-3 sm:top-4 sm:right-4 z-50 flex w-[calc(100vw-1.5rem)] sm:w-96 max-w-sm flex-col h-fit max-h-[calc(100vh-1.5rem)] overflow-y-auto rounded-3xl bg-gradient-to-b from-[#061811] via-[#092218] to-[#04120c] p-5 sm:p-6 shadow-2xl border border-[#c59b4b]/35 lg:hidden"
            >
              {/* Decorative radial glows */}
              <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#c59b4b]/15 blur-3xl" />
              <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[#14593f]/15 blur-3xl" />
              <Sparkles />

              {/* Drawer Header: Sticky Logo & Luxury Close Button */}
              <div className="sticky top-0 z-30 -mx-5 -mt-5 px-5 pt-4 pb-3.5 sm:-mx-6 sm:-mt-6 sm:px-6 sm:pt-5 sm:pb-4 bg-[#061811]/95 backdrop-blur-md border-b border-white/10 flex items-center justify-between shadow-sm">
                <Link href="/" onClick={() => setOpen(false)}>
                  <Logo light size="sm" />
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid h-10 w-10 place-items-center rounded-full border border-[#c59b4b]/40 text-[#c59b4b] transition-all duration-300 hover:bg-[#c59b4b] hover:text-[#09251b]"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Navigation Links (Sanctuary Navigation heading removed) */}
              <div className="relative z-10 py-3">
                <ul className="space-y-1 sm:space-y-1.5">
                  {NAV_LINKS.map((link, index) => {
                    const active = isActive(link.href);
                    const taglines = navbar.taglines;
                    return (
                      <motion.li
                        key={link.href}
                        variants={VARIANTS.drawerItem}
                        initial="hidden"
                        animate="show"
                        transition={{ delay: 0.12 + 0.04 * index, duration: 0.45, ease: EASE }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className={`group flex items-center justify-between py-2 border-b border-white/5 transition-colors ${
                            active ? "text-[#c59b4b]" : "text-white hover:text-[#c59b4b]"
                          }`}
                        >
                          <div>
                            <span className="font-(family-name:--font-heading) text-2xl font-medium tracking-tight block">
                              {link.label}
                            </span>
                            <span className="text-sm tracking-wider text-white/50 group-hover:text-[#c59b4b]/70 transition-colors block">
                              {taglines[index] ?? "Suryavana Retreat"}
                            </span>
                          </div>
                          <span className="font-(family-name:--font-body) text-sm font-semibold tracking-widest text-[#c59b4b]/60 group-hover:text-[#c59b4b] transition-colors">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              {/* Drawer Footer: VIP Action & Direct Contact */}
              <div className="relative z-10 border-t border-white/10 pt-4 space-y-3 flex flex-col items-center">
                <Link href={navbar.cta.href} onClick={() => setOpen(false)} className="relative z-1 inline-flex w-fit items-center justify-center gap-2 overflow-hidden rounded-full font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! shadow-[0_10px_28px_-8px_rgba(198,155,89,0.55)] hover:shadow-[0_16px_36px_-6px_rgba(198,155,89,0.75)] hover:bg-[position:right_center] px-6 py-2.5 text-xs sm:text-sm">
                  {navbar.cta.label}
                </Link>

                <div className="flex w-full items-center justify-between pt-1 text-xs sm:text-sm text-white/70">
                  <a href={`tel:${BRAND.phone}`} className="flex items-center gap-1.5 hover:text-[#c59b4b] transition-colors">
                    <PhoneIcon size={14} className="text-[#c59b4b]" />
                    <span>{BRAND.phone}</span>
                  </a>
                  <a href={`mailto:${BRAND.email}`} className="flex items-center gap-1.5 hover:text-[#c59b4b] transition-colors">
                    <MailIcon size={14} className="text-[#c59b4b]" />
                    <span>{BRAND.email}</span>
                  </a>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}