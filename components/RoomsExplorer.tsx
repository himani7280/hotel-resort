"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Room } from "@/data/data";
import { roomsContent as roomsContent } from "@/data/data";
import { RoomCard } from "./Cards";
import { ChevronDownIcon } from "@/lib/icons";

type RoomsExplorerProps = { rooms: Room[]; filters: string[] };

export function RoomsExplorer({ rooms, filters }: RoomsExplorerProps) {
  const [active, setActive] = useState<string>(roomsContent.explorer.allFilter);
  const filtered = active === roomsContent.explorer.allFilter ? rooms : rooms.filter((room) => room.category === active);
  const visible = filtered;

  return (
    <div>
      {/* Mobile Category Dropdown (< sm) */}
      <div className="sm:hidden mb-8 w-full max-w-xs mx-auto">
        <label htmlFor="rooms-category-select" className="sr-only">
          Select Category
        </label>
        <div className="relative">
          <select
            id="rooms-category-select"
            value={active}
            onChange={(e) => setActive(e.target.value)}
            className="w-full appearance-none rounded-full border border-[#c59b4b]/40 bg-[#09251b] px-5 py-3 pr-10 text-xs font-semibold uppercase tracking-wider text-[#faf7f0] shadow-md outline-none transition-colors focus:border-[#c59b4b]"
          >
            {filters.map((filter) => (
              <option key={filter} value={filter} className="bg-[#09251b] text-white">
                {filter}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#c59b4b]">
            <ChevronDownIcon size={16} />
          </div>
        </div>
      </div>

      {/* Desktop / Tablet Single-Line Category Tabs (>= sm) */}
      <div className="hidden sm:flex mb-10 sm:mb-12 flex-nowrap items-center justify-center gap-2 sm:gap-3 overflow-x-auto pb-1" role="tablist" aria-label={roomsContent.explorer.tabListLabel}>
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={active === filter}
            onClick={() => setActive(filter)}
            className="relative rounded-full px-5 py-2 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            {active === filter && (
              <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-[#09251b]" />
            )}
            <span className={`relative ${active === filter ? "text-white" : "text-[#09251b]"}`}>{filter}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((room) => (
            <motion.div
              key={room.slug}
              layout
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45 }}
            >
              <RoomCard room={room} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
