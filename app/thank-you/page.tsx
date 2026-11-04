import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, IMG } from "@/data/data";
import { PageHero } from "@/components/PageHero";
import { ShieldCheckIcon, PhoneIcon, MailIcon } from "@/lib/icons";
import { miscContent as misc } from "@/data/data";

const page = misc.thankYou;

export const metadata: Metadata = {
  title: page.metadata.title,
  description: page.metadata.description,
};

export default function ThankYouPage() {
  return (
    <>
      <PageHero
        title={page.hero.title}
        subtitle={page.hero.subtitle}
        image={IMG[page.hero.imageKey as keyof typeof IMG]}
        crumbs={page.hero.crumbs}
      />

      <section className="relative isolate mx-auto max-w-3xl px-4 py-8 my-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-6 sm:p-10 lg:p-12 shadow-2xl shadow-[#09251b]/10 border border-[#09251b]/5 text-center">
          <div className="mx-auto flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#c59b4b]/15 text-[#c59b4b] mb-5 sm:mb-6 ring-8 ring-[#c59b4b]/10">
            <ShieldCheckIcon size={36} className="text-[#c59b4b] sm:w-10 sm:h-10" />
          </div>

          <span className="inline-block whitespace-nowrap text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] sm:tracking-[0.25em] text-[#c59b4b]">{page.eyebrow}</span>
          <h2 className="mt-2 font-(family-name:--font-heading) text-2xl font-medium text-[#09251b] sm:text-3xl lg:text-[2.25rem] leading-tight">
            {page.heading}
          </h2>

          <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#53685e]">
            {page.textBefore}<strong className="text-[#09251b] font-semibold">{page.brandName}</strong>{page.textAfter}
          </p>

          <div className="mt-6 sm:mt-8 rounded-2xl bg-[#f2ebdc]/40 border border-[#09251b]/10 p-4 sm:p-5 max-w-md mx-auto text-sm text-[#09251b]">
            <p className="text-sm uppercase tracking-widest text-[#53685e] font-semibold">{page.guarantee.label}</p>
            <p className="mt-1 font-(family-name:--font-heading) text-base sm:text-lg font-medium text-[#09251b]">{page.guarantee.text}</p>
          </div>

          <div className="mt-8 flex items-center justify-center border-t border-[#09251b]/10 pt-6">
            {page.links.map((link) => (
              <Link key={link.href} href={link.href} className="relative z-1 inline-flex items-center justify-center overflow-hidden rounded-full font-bold uppercase transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! shadow-[0_10px_28px_-8px_rgba(198,155,89,0.55)] hover:shadow-[0_16px_36px_-6px_rgba(198,155,89,0.75)] hover:bg-[position:right_center] w-fit inline-flex whitespace-nowrap shrink-0 px-6 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm tracking-[0.12em] sm:tracking-[0.16em] inline-flex items-center gap-2">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#09251b]/10 text-sm text-[#53685e]">
            <p>{page.urgent}</p>
            <div className="mt-3 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-sm text-[#09251b] font-medium">
              <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 hover:text-[#c59b4b] transition-colors">
                <PhoneIcon size={16} className="text-[#c59b4b]" />
                {BRAND.phone}
              </a>
              <span className="hidden sm:inline text-[#53685e]/40">&bull;</span>
              <a href={`mailto:${BRAND.email}`} className="inline-flex items-center gap-2 hover:text-[#c59b4b] transition-colors">
                <MailIcon size={16} className="text-[#c59b4b]" />
                {BRAND.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
