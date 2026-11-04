"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Post, Room } from "@/data/data";
import { Photo } from "./Photo";
import { Spotlight } from "./Spotlight";
import { homeContent as home } from "@/data/data";

const formatPrice = (price: number) => `${home.cards.currency}${price.toLocaleString(home.cards.priceLocale)}`;
const HOVER = { type: "spring", stiffness: 140, damping: 18 } as const;

const Arrow = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export function RoomCard({ room }: { room: Room }) {
  return (
    <motion.article whileHover={{ y: -8 }} transition={HOVER} className="h-full">
      <Spotlight className="group flex h-full flex-col overflow-hidden rounded-2xl sm:rounded-3xl bg-white border border-[#09251b]/12 shadow-[0_10px_30px_rgba(9,37,27,0.08)] transition-all duration-500 hover:border-[#c59b4b]/60 hover:shadow-[0_20px_45px_rgba(9,37,27,0.15)]">
        {/* Photo Container */}
        <Link href={`/rooms/${room.slug}`} className="relative block h-56 sm:h-64 overflow-hidden" aria-label={`${room.name} ${home.cards.detailsSuffix}`}>
          <Photo src={room.image} alt={room.name} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09251b]/85 via-[#09251b]/30 to-transparent" />
          
          {/* Top Category Badge */}
          <span className="absolute left-3.5 top-3.5 sm:left-4 sm:top-4 rounded-full bg-[#09251b]/85 border border-white/20 backdrop-blur-md px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#c59b4b] shadow-md">
            {room.category}
          </span>
          
          {/* Bottom Price Accent */}
          <div className="absolute bottom-3.5 left-4 right-4 flex items-baseline justify-between text-white">
            <p className="flex items-baseline gap-1.5">
              <span className="font-(family-name:--font-heading) text-2xl sm:text-3xl font-semibold tracking-tight text-white drop-shadow-md">
                {formatPrice(room.price)}
              </span>
              <span className="text-xs uppercase tracking-wider text-white/80 font-medium">
                {home.cards.perNight}
              </span>
            </p>
          </div>
        </Link>

        {/* Card Body */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 bg-white">
          <div>
            <h3 className="font-(family-name:--font-heading) text-xl sm:text-2xl font-medium leading-snug text-[#09251b] transition-colors duration-300 group-hover:text-[#14593f]">
              <Link href={`/rooms/${room.slug}`}>{room.name}</Link>
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#53685e] leading-relaxed line-clamp-2">{room.tagline}</p>
            
            {/* Fact Pills */}
            <ul className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-[#09251b]/85">
              {[`${room.size} ${home.cards.sizeUnit}`, `${home.cards.guestsPrefix} ${room.guests} ${home.cards.guestsSuffix}`, room.bed].map((fact) => (
                <li key={fact} className="rounded-lg bg-[#faf7f0] border border-[#e8dfcf] px-2.5 py-1">
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          {/* Action CTA Button */}
          <div className="mt-5 pt-4 border-t border-[#09251b]/10 flex items-center justify-between">
            <Link
              href={`/rooms/${room.slug}`}
              className="relative z-1 inline-flex w-fit items-center justify-center gap-2 overflow-hidden rounded-full font-bold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! shadow-[0_6px_20px_-6px_rgba(198,155,89,0.45)] hover:shadow-[0_12px_28px_-6px_rgba(198,155,89,0.7)] hover:bg-[position:right_center] px-5 py-2.5 text-xs"
            >
              <span>{home.cards.roomLink}</span>
              <span className="group-hover:translate-x-1 transition-transform">
                <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </Spotlight>
    </motion.article>
  );
}

export function BlogCard({ post }: { post: Post }) {
  return (
    <motion.article whileHover={{ y: -8 }} transition={HOVER} className="h-full">
      <Spotlight className="group flex h-full flex-col overflow-hidden rounded-2xl sm:rounded-3xl bg-white border border-[#09251b]/12 shadow-[0_10px_30px_rgba(9,37,27,0.08)] transition-all duration-500 hover:border-[#c59b4b]/60 hover:shadow-[0_20px_45px_rgba(9,37,27,0.15)]">
        {/* Photo Container */}
        <Link href={`/blog/${post.slug}`} className="relative block h-52 sm:h-60 overflow-hidden" aria-label={post.title}>
          <Photo src={post.image} alt={post.title} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09251b]/85 via-[#09251b]/30 to-transparent" />
          
          {/* Top Category Badge */}
          <span className="absolute left-3.5 top-3.5 sm:left-4 sm:top-4 rounded-full bg-[#09251b]/85 border border-white/20 backdrop-blur-md px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#c59b4b] shadow-md">
            {post.category}
          </span>

          {/* Bottom Date Badge */}
          <span className="absolute bottom-3.5 left-4 rounded-full bg-black/60 border border-white/10 backdrop-blur-md px-2.5 py-1 text-xs font-medium text-white/90">
            {post.date}
          </span>
        </Link>

        {/* Card Body */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 bg-white">
          <div>
            <h3 className="font-(family-name:--font-heading) text-xl sm:text-2xl font-medium leading-snug text-[#09251b] transition-colors duration-300 group-hover:text-[#14593f] line-clamp-2">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#53685e] line-clamp-3">{post.excerpt}</p>
          </div>

          {/* Action CTA Button */}
          <div className="mt-5 pt-4 border-t border-[#09251b]/10 flex items-center justify-between">
            <Link
              href={`/blog/${post.slug}`}
              className="relative z-1 inline-flex w-fit items-center justify-center gap-2 overflow-hidden rounded-full font-bold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! shadow-[0_6px_20px_-6px_rgba(198,155,89,0.45)] hover:shadow-[0_12px_28px_-6px_rgba(198,155,89,0.7)] hover:bg-[position:right_center] px-5 py-2.5 text-xs"
            >
              <span>{home.cards.readStory}</span>
              <span className="group-hover:translate-x-1 transition-transform">
                <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </Spotlight>
    </motion.article>
  );
}
