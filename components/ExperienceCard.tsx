"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import type { Experience } from "@/data/data";
import { Photo } from "./Photo";
import { homeContent as home } from "@/data/data";

/** Image card whose details slide up on hover, keyboard focus, or tap. */
export function ExperienceCard({ item }: { item: Experience }) {
  const [open, setOpen] = useState(false);

  return (
    <article
      className="group relative h-[360px] sm:h-[430px] lg:h-[470px] overflow-hidden rounded-[1.75rem] bg-[#09251b] shadow-lg shadow-[#09251b]/10"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <Photo src={item.image} alt={item.title} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09251b] via-[#09251b]/40 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 lg:p-7 text-white">
        <h3 className="font-(family-name:--font-heading) text-xl sm:text-2xl lg:text-3xl font-medium leading-tight">{item.title}</h3>
        <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-white/80 leading-relaxed line-clamp-2">{item.text}</p>

        <motion.div
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden px-1 pt-1 pb-3"
        >
          <p className="mt-2.5 sm:mt-3.5 border-t border-white/20 pt-2.5 sm:pt-3 text-xs sm:text-sm leading-relaxed text-white/90 line-clamp-2 sm:line-clamp-none">{item.back}</p>
          <div className="mt-3 sm:mt-4 pb-1">
            <Link
              href={item.href}
              className="relative z-1 inline-flex w-fit items-center justify-center gap-2 overflow-hidden rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-xs font-bold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! shadow-[0_10px_28px_-8px_rgba(198,155,89,0.55)] hover:shadow-[0_16px_36px_-6px_rgba(198,155,89,0.75)] hover:bg-[position:right_center]"
            >
              {(home.experienceCard.ctaByTitle as Record<string, string>)[item.title] ?? home.experienceCard.defaultCta}
            </Link>
          </div>
        </motion.div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className={`absolute right-4 sm:right-6 top-[-2.75rem] sm:top-[-3.5rem] grid h-9 w-9 sm:h-11 sm:w-11 place-items-center rounded-full bg-[#c59b4b] text-[#09251b] transition-transform duration-500 md:hidden shadow-md ${open ? "rotate-45" : ""}`}
        >
          <span className="sr-only">{open ? home.experienceCard.hideDetails : home.experienceCard.showDetails}</span>
          <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>
    </article>
  );
}
