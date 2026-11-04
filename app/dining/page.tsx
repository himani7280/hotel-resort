import type { Metadata } from "next";
import Link from "next/link";
import { IMG } from "@/data/data";
import { diningContent as dining } from "@/data/data";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { Sparkles } from "@/components/BgFx";
import { SectionHeading } from "@/components/SectionHeading";
import { Spotlight } from "@/components/Spotlight";
import { BreakfastIcon, LeafIcon } from "@/lib/icons";

export const metadata: Metadata = dining.metadata;

const img = (key: string): string => (IMG as Record<string, string>)[key] ?? "";

const ICONS = { leaf: LeafIcon, breakfast: BreakfastIcon } as const;

export default function DiningPage() {
  const { philosophy, venuesSection, cta } = dining;
  return (
    <>
      <PageHero
        title={dining.hero.title}
        subtitle={dining.hero.subtitle}
        image={img(dining.hero.imageKey)}
        crumbs={dining.hero.crumbs}
      />

      {/* Philosophy Section - Left/Right Aligned Layout */}
      <section className="relative isolate mx-auto max-w-7xl px-4 py-8 my-4 sm:px-6 lg:px-8">
        <Sparkles />
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left Column: Left-aligned Editorial Content */}
          <div className="flex h-full flex-col justify-between text-left">
            <p className="inline-flex items-center gap-2 sm:gap-2.5 text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#14593f] whitespace-nowrap shrink-0">
              <span className="h-px w-3.5 sm:w-6 bg-[#c59b4b] shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap shrink-0">{philosophy.eyebrow}</span>
            </p>
            <h2 className="mt-2.5 font-(family-name:--font-heading) text-2xl sm:text-3xl lg:text-[2.25rem] font-medium leading-[1.2] text-[#09251b]">
              {philosophy.title}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#53685e]">
              {philosophy.description}
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {philosophy.badges.map((b) => {
                const Icon = ICONS[b.icon as keyof typeof ICONS];
                return (
                  <div
                    key={b.title}
                    className="group rounded-2xl border border-[#09251b]/10 bg-white p-4.5 shadow-sm transition-all duration-300 hover:border-[#c59b4b]/50 hover:shadow-md"
                  >
                    <span className={`grid h-10 w-10 place-items-center rounded-xl ${b.iconWrapClass} transition-all duration-300 group-hover:bg-[#c59b4b] group-hover:text-[#09251b] group-hover:scale-110 shadow-sm`}>
                      <Icon size={18} />
                    </span>
                    <h4 className="mt-2.5 font-(family-name:--font-heading) text-base font-semibold text-[#09251b] group-hover:text-[#14593f] transition-colors">
                      {b.title}
                    </h4>
                    <p className="mt-1 text-sm text-[#53685e] leading-relaxed">{b.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Architectural Image & Stat Card */}
          <div className="relative flex flex-col h-full min-h-[380px] sm:min-h-[440px] lg:min-h-0">
            <Reveal dir="zoom" className="relative flex-1 h-full w-full overflow-hidden rounded-[2.5rem] shadow-2xl border-2 border-[#c59b4b]/30 group">
              <Photo
                src={img(philosophy.imageKey)}
                alt={philosophy.imageAlt}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09251b]/40 via-transparent to-transparent" />
            </Reveal>

            <div className="absolute -bottom-5 left-4 sm:-bottom-6 sm:-left-6 flex items-center gap-4 rounded-2xl bg-[#09251b] p-4 text-white shadow-2xl border border-[#c59b4b]/30">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#c59b4b] text-[#09251b] font-(family-name:--font-heading) font-bold text-xl shadow-md">
                {philosophy.stat.number}
              </div>
              <div className="min-w-0 pr-2">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#c59b4b]">{philosophy.stat.label}</p>
                <p className="text-sm text-white/80 line-clamp-1">{philosophy.stat.text}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Venues Detail Section */}
      <section className="relative isolate mx-auto max-w-7xl px-4 py-8 my-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={venuesSection.eyebrow}
          title={venuesSection.title}
          description={venuesSection.description}
          center
        />

        <div className="mt-12 space-y-12">
          {dining.venues.map((venue, idx) => (
            <Reveal key={venue.name} delay={idx * 0.1}>
              <Spotlight className="group overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-[#09251b]/5 ring-1 ring-[#09251b]/10 transition-all duration-300 hover:shadow-2xl">
                <div className={`grid gap-8 lg:grid-cols-12 items-center ${idx % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                  <div className={`relative h-72 sm:h-84 lg:h-full lg:min-h-[360px] overflow-hidden ${idx % 2 === 1 ? "lg:col-span-6 lg:order-2" : "lg:col-span-6"}`}>
                    <Photo src={img(venue.imageKey)} alt={venue.name} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute left-4 top-4 rounded-full bg-[#09251b]/85 backdrop-blur-md px-3.5 py-1.5 text-sm font-semibold uppercase tracking-[0.18em] text-[#c59b4b] border border-[#c59b4b]/20">
                      {venue.dressCode}
                    </span>
                  </div>

                  <div className={`p-6 sm:p-8 lg:p-10 ${idx % 2 === 1 ? "lg:col-span-6 lg:order-1" : "lg:col-span-6"}`}>
                    

                    <h3 className="mt-3 font-(family-name:--font-heading) text-2xl sm:text-3xl font-semibold text-[#09251b] group-hover:text-[#14593f] transition-colors">
                      {venue.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#c59b4b]">{venue.tagline}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#0a1c15]/75 line-clamp-2">
                      {venue.description}
                    </p>

                    <div className="mt-6 border-t border-[#09251b]/10 pt-4">
                      <p className="text-sm font-semibold uppercase tracking-wider text-[#09251b]/70 mb-2.5">{venuesSection.highlightsLabel}</p>
                      <div className="flex flex-wrap gap-2">
                        {venue.highlights.slice(0, 3).map((h) => (
                          <span key={h} className="rounded-full bg-[#f2ebdc] px-3 py-1 text-sm font-medium text-[#09251b] transition-colors hover:bg-[#c59b4b] hover:text-[#09251b]">
                            {venuesSection.highlightPrefix}{h}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 pt-5 border-t border-[#09251b]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <Link
                        href={venuesSection.reserve.href}
                        className="relative z-1 inline-flex w-fit items-center justify-center gap-2 overflow-hidden rounded-full font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! shadow-[0_8px_20px_-6px_rgba(198,155,89,0.5)] hover:shadow-[0_14px_30px_-6px_rgba(198,155,89,0.7)] hover:bg-[position:right_center] px-6 sm:px-7 py-2.5 sm:py-3 text-xs sm:text-sm"
                      >
                        <span>{venuesSection.reserve.label}</span> <span>{venuesSection.reserve.arrow}</span>
                      </Link>
                      <span className="text-sm text-[#53685e] font-medium">{venue.cuisine}</span>
                    </div>
                  </div>
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="relative isolate mx-auto max-w-7xl px-4 py-8 my-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#09251b] p-8 sm:p-12 text-center text-white shadow-2xl">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#c59b4b]/15 blur-3xl" />
            <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-[#14593f]/20 blur-3xl" />
            <h3 className="relative font-(family-name:--font-heading) text-3xl font-medium sm:text-4xl">
              {cta.title}
            </h3>
            <p className="relative mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80">
              {cta.text}
            </p>
            <div className="relative mt-8 flex justify-center">
              <Link
                href={cta.primary.href}
                className="relative z-1 inline-flex w-fit items-center justify-center gap-2 overflow-hidden rounded-full font-bold tracking-[0.12em] sm:tracking-[0.16em] uppercase whitespace-nowrap shrink-0 transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! shadow-[0_10px_28px_-8px_rgba(198,155,89,0.55)] hover:shadow-[0_16px_36px_-6px_rgba(198,155,89,0.75)] hover:bg-[position:right_center] px-6 sm:px-8 py-3 text-xs sm:text-sm text-center max-w-[calc(100vw-4rem)]"
              >
                <span>{cta.primary.label}</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
