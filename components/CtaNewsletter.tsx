"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { VARIANTS, ctaVariant } from "@/data/data";
import { ArrowRightIcon } from "@/lib/icons";

// Default data pulled from sections.Cta.variants.HotelResortCta1
const newsletter = ctaVariant;

type CtaNewsletterProps = {
  eyebrow?: string;
  headingBefore?: string;
  headingAccent?: string;
  headingAfter?: string;
  text?: string;
  cta?: {
    label: string;
    href: string;
  };
};

export function CtaNewsletter(props: CtaNewsletterProps) {
  const eyebrow = props.eyebrow ?? newsletter.eyebrow;
  const headingBefore = props.headingBefore ?? newsletter.headingBefore;
  const headingAccent = props.headingAccent ?? newsletter.headingAccent;
  const headingAfter = props.headingAfter ?? newsletter.headingAfter;
  const text = props.text ?? newsletter.text;
  const cta = props.cta ?? newsletter.cta;

  return (
    <section className="relative isolate mx-auto max-w-7xl px-4 py-4 my-4 sm:px-6 lg:px-8">
      <motion.div
        variants={VARIANTS.reveal.up}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
        className="rounded-3xl bg-gradient-to-r from-[#09251b]/95 via-[#0a2e21] to-[#09251b]/95 p-8 sm:p-12 border border-[#c59b4b]/25 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-[#c59b4b]/10 blur-2xl pointer-events-none" />
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-block whitespace-nowrap text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] sm:tracking-[0.25em] text-[#c59b4b]">{eyebrow}</span>
            <h2 className="mt-2 font-(family-name:--font-heading) text-2xl font-medium text-white sm:text-3xl lg:text-[2.25rem] leading-[1.25]">
              {headingBefore}
              <span className="bg-[linear-gradient(100deg,color-mix(in_srgb,#c59b4b_60%,white)_0%,#c59b4b_45%,color-mix(in_srgb,#c59b4b_50%,white)_100%)] bg-clip-text text-transparent italic inline-block pr-2.5 -mr-1.5 align-baseline">
                {headingAccent}
              </span>
              {headingAfter}
            </h2>
            <p className="mt-3 text-sm text-white/75 max-w-lg leading-relaxed">
              {text}
            </p>
          </div>

          <div className="flex items-center justify-start lg:justify-end">
            <motion.div variants={VARIANTS.scale}>
              <Link
                href={cta?.href || "/contact"}
                className="relative z-1 inline-flex items-center justify-center overflow-hidden rounded-full transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! hover:shadow-[0_16px_36px_-6px_rgba(198,155,89,0.75)] hover:bg-[position:right_center] inline-flex items-center gap-2 whitespace-nowrap shrink-0 w-fit px-6 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm font-bold tracking-[0.12em] sm:tracking-[0.16em] uppercase shadow-lg transition-transform duration-300 hover:scale-105"
              >
                <span>{cta?.label || "Contact Us"}</span>
                <ArrowRightIcon size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}


