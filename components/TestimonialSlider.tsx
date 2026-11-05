"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Testimonial } from "@/data/data";
import { testimonialsVariant } from "@/data/data";
import { ArrowLeftIcon, ArrowRightIcon } from "@/lib/icons";

export const Stars = ({ count }: { count: number }) => (
  <span className="whitespace-nowrap text-[#c59b4b] text-sm" aria-label={`${count} out of 5 stars`}>
    {"★".repeat(count)}
    <span className="text-[#c59b4b]/30">{"★".repeat(5 - count)}</span>
  </span>
);

export const Avatar = ({ name, avatar }: { name: string; avatar?: string }) => {
  const [error, setError] = useState(false);

  if (avatar && !error) {
    return (
      <img
        src={avatar}
        alt={name}
        onError={() => setError(true)}
        className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-[#c59b4b]/40 shadow-sm"
        loading="lazy"
      />
    );
  }

  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#c59b4b] to-[#14593f] font-(family-name:--font-heading) text-sm font-semibold text-white ring-2 ring-[#c59b4b]/30">
      {name
        .split(/[\s&]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")}
    </span>
  );
};

function TestimonialCard({ item, index }: { item: Testimonial; index: number }) {
  return (
    <div className="relative flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#c59b4b]/50 hover:bg-white/[0.08] hover:shadow-[0_10px_30px_rgba(197,155,75,0.15)] group">
      <div className="flex items-center justify-between gap-3 mb-2">
        <Stars count={item.rating} />
        <span className="text-[0.68rem] font-mono font-semibold tracking-wider text-[#c59b4b] bg-[#c59b4b]/10 px-2.5 py-0.5 rounded-full border border-[#c59b4b]/20">
          0{index}
        </span>
      </div>
      
      <div className="space-y-2.5 pr-2 flex-1">
        <blockquote className="font-(family-name:--font-heading) text-sm sm:text-base leading-relaxed text-white/90">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
        <Avatar name={item.name} avatar={item.avatar} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{item.name}</p>
          <p className="truncate text-xs text-[#c59b4b]/80 font-medium">
            {item.from} &middot; {item.stay}
          </p>
        </div>
      </figcaption>
    </div>
  );
}

export function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const [currentPage, setCurrentPage] = useState(0);
  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));

  const prev = () => setCurrentPage((p) => (p === 0 ? totalPages - 1 : p - 1));
  const next = () => setCurrentPage((p) => (p === totalPages - 1 ? 0 : p + 1));

  const currentItems = items.slice(currentPage * pageSize, currentPage * pageSize + pageSize);
  const startCount = currentPage * pageSize + 1;
  const endCount = Math.min((currentPage + 1) * pageSize, items.length);

  const labels = (testimonialsVariant as { labels?: { showing: string; of: string; impressions: string; prevAria: string; nextAria: string } }).labels ?? {
    showing: "Showing",
    of: "of",
    impressions: "Guest Impressions",
    prevAria: "Previous testimonials",
    nextAria: "Next testimonials",
  };

  return (
    <div className="w-full space-y-6 sm:space-y-8">
      {/* 3 Cards Carousel View with Smooth Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6"
        >
          {currentItems.map((item, i) => (
            <TestimonialCard
              key={`${item.name}-${currentPage * pageSize + i}`}
              item={item}
              index={currentPage * pageSize + i + 1}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Luxury Carousel Controls with Slide & 3 Card Counting */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-white/10">
        {/* Card Range Counter */}
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-white/60">
          <span className="h-1.5 w-1.5 rounded-full bg-[#c59b4b]" />
          <span>{labels.showing} <strong className="text-[#c59b4b] font-mono">0{startCount}–0{endCount}</strong> {labels.of} <strong className="text-white font-mono">0{items.length}</strong> {labels.impressions}</span>
        </div>

        {/* Carousel Pagination & Navigation Controls */}
        <div className="flex items-center gap-3">
          {/* Previous Button */}
          <button
            type="button"
            onClick={prev}
            aria-label={labels.prevAria}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#c59b4b]/30 bg-white/5 text-[#c59b4b] transition-all duration-200 hover:bg-[#c59b4b] hover:text-[#09251b] hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
          >
            <ArrowLeftIcon size={16} />
          </button>

          {/* Slide Counting Display */}
          <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-inner">
            <span className="font-mono text-sm font-bold text-[#c59b4b]">0{currentPage + 1}</span>
            <span className="text-white/30 text-xs">/</span>
            <span className="font-mono text-xs text-white/60">0{totalPages}</span>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center gap-1.5 mx-1">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentPage(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentPage === idx ? "w-6 bg-[#c59b4b]" : "w-2 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={next}
            aria-label={labels.nextAria}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#c59b4b]/30 bg-white/5 text-[#c59b4b] transition-all duration-200 hover:bg-[#c59b4b] hover:text-[#09251b] hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
          >
            <ArrowRightIcon size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
