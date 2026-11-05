"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { GalleryItem } from "@/data/data";
import { Photo } from "./Photo";
import { ChevronDownIcon } from "@/lib/icons";

type GalleryExplorerProps = { items: GalleryItem[]; categories: string[] };

/**
 * Balanced Bento pattern for 5 items (used by individual category filters).
 * Responsive layout with varied sizes & flush alignment on all screens:
 * - Mobile (< lg, 2 columns):
 *   - Row 1: Item 0 (2 cols x 1 row) -> Wide banner
 *   - Rows 2-3: Item 1 (1 col x 2 rows) -> Tall portrait (left)
 *               Item 2 (1 col x 1 row) -> Compact box (right top)
 *               Item 3 (1 col x 1 row) -> Compact box (right bottom)
 *   - Row 4: Item 4 (2 cols x 1 row) -> Wide banner
 *   Total: 4 rows x 2 cols = 8 cells (100% flush, varied proportions, zero gaps)
 *
 * - Desktop (>= lg, 4 columns):
 *   - Row 1: Item 0 (2 cols x 1 row) + Item 1 (2 cols x 1 row) = 4 cols wide
 *   - Rows 2-3: Item 2 (1 col x 2 rows) + Item 3 (2 cols x 2 rows) + Item 4 (1 col x 2 rows) = 4 cols wide
 *   Total: 3 rows x 4 cols = 12 cells (100% flush, varied proportions, zero gaps)
 */
const PATTERNS_5 = [
  "col-span-2 row-span-1 lg:col-span-2 lg:row-span-1", // 0: Wide banner
  "col-span-1 row-span-2 lg:col-span-2 lg:row-span-1", // 1: Tall portrait on mobile / wide on desktop
  "col-span-1 row-span-1 lg:col-span-1 lg:row-span-2", // 2: Compact box on mobile / tall portrait on desktop
  "col-span-1 row-span-1 lg:col-span-2 lg:row-span-2", // 3: Compact box on mobile / focal hero box on desktop
  "col-span-2 row-span-1 lg:col-span-1 lg:row-span-2", // 4: Wide banner on mobile / tall portrait on desktop
];

/**
 * Balanced Bento pattern for 25 items ("All" category).
 * Both mobile (2 columns) and desktop (4 columns) maintain varied sizes and perfect alignment.
 *
 * Desktop layout:
 * Every 5-item group has a wide-banner pair (Part A, 1 row) followed by a 3-item Bento (Part B, 2 rows)
 * containing exactly ONE focal big 2x2 image (alternating Center -> Left -> Right -> Left -> Center).
 * This guarantees that two big images NEVER appear adjacent (horizontally or vertically).
 */
const PATTERNS_25 = [
  // Block 1 (0-4): Big image in Center
  "col-span-2 row-span-1 lg:col-span-2 lg:row-span-1",
  "col-span-1 row-span-2 lg:col-span-2 lg:row-span-1",
  "col-span-1 row-span-1 lg:col-span-1 lg:row-span-2",
  "col-span-1 row-span-1 lg:col-span-2 lg:row-span-2", // 3: Big 2x2 (Center)
  "col-span-2 row-span-1 lg:col-span-1 lg:row-span-2",

  // Block 2 (5-9): Big image on Left
  "col-span-2 row-span-1 lg:col-span-2 lg:row-span-1",
  "col-span-1 row-span-1 lg:col-span-2 lg:row-span-1",
  "col-span-1 row-span-2 lg:col-span-2 lg:row-span-2", // 7: Big 2x2 (Left)
  "col-span-1 row-span-1 lg:col-span-1 lg:row-span-2",
  "col-span-2 row-span-1 lg:col-span-1 lg:row-span-2",

  // Block 3 (10-14): Big image on Right
  "col-span-2 row-span-1 lg:col-span-2 lg:row-span-1",
  "col-span-1 row-span-2 lg:col-span-2 lg:row-span-1",
  "col-span-1 row-span-1 lg:col-span-1 lg:row-span-2",
  "col-span-1 row-span-1 lg:col-span-1 lg:row-span-2",
  "col-span-2 row-span-1 lg:col-span-2 lg:row-span-2", // 14: Big 2x2 (Right)

  // Block 4 (15-19): Big image on Left
  "col-span-2 row-span-1 lg:col-span-2 lg:row-span-1",
  "col-span-1 row-span-1 lg:col-span-2 lg:row-span-1",
  "col-span-1 row-span-2 lg:col-span-2 lg:row-span-2", // 17: Big 2x2 (Left)
  "col-span-1 row-span-1 lg:col-span-1 lg:row-span-2",
  "col-span-2 row-span-1 lg:col-span-1 lg:row-span-2",

  // Block 5 (20-24): Big image in Center
  "col-span-2 row-span-1 lg:col-span-2 lg:row-span-1",
  "col-span-1 row-span-2 lg:col-span-2 lg:row-span-1",
  "col-span-1 row-span-1 lg:col-span-1 lg:row-span-2",
  "col-span-1 row-span-1 lg:col-span-2 lg:row-span-2", // 23: Big 2x2 (Center)
  "col-span-2 row-span-1 lg:col-span-1 lg:row-span-2",
];

function getSpanClasses(index: number, total: number) {
  if (total === 5) {
    return PATTERNS_5[index % PATTERNS_5.length];
  }
  if (total === 25) {
    return PATTERNS_25[index % PATTERNS_25.length];
  }
  return PATTERNS_5[index % PATTERNS_5.length];
}

export function GalleryExplorer({ items, categories }: GalleryExplorerProps) {
  const [active, setActive] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const visible = active === "All" ? items : items.filter((item) => item.category === active);

  const step = useCallback(
    (delta: number) =>
      setOpen((current) =>
        current === null ? null : (current + delta + visible.length) % visible.length,
      ),
    [visible.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  const current = open === null ? undefined : visible[open];

  return (
    <div>
      {/* Mobile Category Dropdown (< sm) */}
      <div className="sm:hidden mb-7 w-full max-w-xs mx-auto">
        <label htmlFor="gallery-category-select" className="sr-only">
          Select Category
        </label>
        <div className="relative">
          <select
            id="gallery-category-select"
            value={active}
            onChange={(e) => setActive(e.target.value)}
            className="w-full appearance-none rounded-full border border-[#c59b4b]/40 bg-[#09251b] px-5 py-3 pr-10 text-xs font-semibold uppercase tracking-wider text-[#faf7f0] shadow-md outline-none transition-colors focus:border-[#c59b4b]"
          >
            {categories.map((category) => (
              <option key={category} value={category} className="bg-[#09251b] text-white">
                {category}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#c59b4b]">
            <ChevronDownIcon size={16} />
          </div>
        </div>
      </div>

      {/* Desktop / Tablet Single-Line Category Tabs (>= sm) */}
      <div
        className="hidden sm:flex mb-8 sm:mb-10 flex-nowrap items-center justify-center gap-2 sm:gap-3 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Gallery categories"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={active === category}
            onClick={() => setActive(category)}
            className="relative rounded-full px-5 py-2 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            {active === category && (
              <motion.span
                layoutId="gallery-pill"
                className="absolute inset-0 rounded-full bg-[#09251b]"
              />
            )}
            <span className={`relative ${active === category ? "text-white" : "text-[#09251b]"}`}>
              {category}
            </span>
          </button>
        ))}
      </div>

      {/* ── Responsive Bento Grid (Varied on Mobile & Desktop, Flush Aligned) ── */}
      <motion.div
        layout
        className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 auto-rows-[135px] sm:auto-rows-[165px] lg:auto-rows-[195px] grid-flow-dense"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((item, i) => (
            <motion.button
              key={item.src}
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, delay: Math.min(i * 0.025, 0.25) }}
              onClick={() => setOpen(i)}
              aria-label={`Open ${item.title}`}
              className={`group relative cursor-zoom-in overflow-hidden rounded-xl sm:rounded-2xl text-left shadow-sm hover:shadow-md transition-shadow ${getSpanClasses(i, visible.length)}`}
            >
              <Photo
                src={item.src}
                alt={item.title}
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#09251b]/85 via-[#09251b]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 translate-y-2 sm:translate-y-3 p-2.5 sm:p-4 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="block text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#c59b4b]">
                  {item.category}
                </span>
                <span className="mt-0.5 sm:mt-1 block font-(family-name:--font-heading) text-xs sm:text-base leading-tight line-clamp-1 sm:line-clamp-2">
                  {item.title}
                </span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* ── Lightbox (portal: page-transition transforms would otherwise trap position:fixed) ── */}
      {mounted && createPortal(
      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[99999] m-0 flex items-center justify-center bg-black/92 backdrop-blur-md"
          >
            {/* Image + caption — stop click propagation */}
            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center w-full max-w-[90vw] px-[clamp(0.5rem,5vw,4.5rem)]"
            >
              {/* Image wrapper */}
              <div className="relative w-full h-[78vh]">
                <Image
                  src={current.src}
                  alt={current.title}
                  fill
                  unoptimized
                  sizes="100vw"
                  className="object-contain rounded-2xl"
                  priority
                />
              </div>

              {/* Caption */}
              <div className="mt-4 text-center">
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#f59e0b]">
                  {current.category}
                </p>
                <p className="mt-1 text-lg text-white font-(family-name:--font-heading)">
                  {current.title}
                </p>
                <p className="mt-1 text-sm text-white/60">
                  {(open ?? 0) + 1} / {visible.length}
                </p>
              </div>
            </motion.div>

            {/* ✕ Close */}
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close viewer"
              className="absolute top-5 right-5 z-[100000] grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white text-2xl backdrop-blur-md transition-colors hover:bg-[#c59b4b] hover:text-[#09251b] cursor-pointer"
            >
              ×
            </button>

            {/* ‹ Prev */}
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-[100000] grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-white/10 text-white text-2xl backdrop-blur-md transition-colors hover:bg-[#c59b4b] hover:text-[#09251b] cursor-pointer"
            >
              ‹
            </button>

            {/* › Next */}
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-[100000] grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-white/10 text-white text-2xl backdrop-blur-md transition-colors hover:bg-[#c59b4b] hover:text-[#09251b] cursor-pointer"
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body,
    )}
    </div>
  );
}
