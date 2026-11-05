import Link from "next/link";
import { EXPERIENCES, HOME, POSTS, ROOMS, TESTIMONIALS } from "@/data/data";
import { BlogCard, RoomCard } from "@/components/Cards";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { ExperienceCard } from "@/components/ExperienceCard";
import { Float, Magnetic } from "@/components/Fx";
import { Glows, Sparkles } from "@/components/BgFx";
import { HomeHero } from "@/components/HomeHero";
import { Counter, Reveal, StackList } from "@/components/Motion";
import { Photo } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";
import { SunIcon, LeafIcon, ShieldCheckIcon } from "@/lib/icons";
import { homeContent as home } from "@/data/data";

const PILLAR_ICONS = { sun: SunIcon, leaf: LeafIcon, shield: ShieldCheckIcon } as const;

export default function Home() {
  const [introMain, introSecondary] = HOME.introImages;

  return (
    <>
      <HomeHero images={HOME.heroImages} phrases={HOME.heroPhrases} />

      {/* ── About the Resort ── */}
      <section className="relative isolate overflow-hidden py-8 sm:py-10 lg:py-12">
        <Glows />
        <Sparkles />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Left: Text */}
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 sm:gap-2.5 text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#14593f] whitespace-nowrap shrink-0">
                <span className="h-px w-3.5 sm:w-6 md:w-8 bg-[#c59b4b] shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap shrink-0">{home.about.eyebrow}</span>
              </p>
              <h2 className="font-(family-name:--font-heading) text-2xl font-medium leading-[1.2] text-[#09251b] sm:text-3xl lg:text-[2.25rem]">
                <span className="block">{home.about.titleLine1}</span>
                <span className="block bg-[linear-gradient(100deg,color-mix(in_srgb,#c59b4b_60%,white)_0%,#c59b4b_45%,color-mix(in_srgb,#c59b4b_50%,white)_100%)] bg-clip-text text-transparent italic mt-1 sm:mt-2 inline-block pr-[0.22em] -mr-[0.12em] align-baseline">
                  {home.about.titleLine2}
                </span>
              </h2>

              <Reveal delay={0.15} className="mt-4 leading-relaxed text-[#53685e] text-sm sm:text-base">
                <p>{HOME.introText[0]}</p>
              </Reveal>

              {/* Pillars */}
              <div className="mt-6 grid grid-cols-3 gap-3 border-y border-[#09251b]/10 py-4 text-[#09251b]">
                {home.about.pillars.map((pillar) => {
                  const PillarIcon = PILLAR_ICONS[pillar.icon as keyof typeof PILLAR_ICONS];
                  return (
                    <div key={pillar.label} className="space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <PillarIcon size={16} className="text-[#c59b4b] shrink-0" />
                        <span className="font-(family-name:--font-heading) text-xl font-semibold text-[#c59b4b] sm:text-2xl">
                          <Counter
                            value={pillar.value}
                            suffix={pillar.suffix}
                            decimals={"decimals" in pillar ? pillar.decimals : undefined}
                          />
                        </span>
                      </div>
                      <p className="text-sm font-semibold uppercase tracking-wider text-[#53685e]">{pillar.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <Reveal delay={0.3}>
              <Magnetic>
                <Link href={home.about.cta.href} className="relative z-1 inline-flex w-fit items-center justify-center gap-2 overflow-hidden rounded-full px-6 sm:px-8 py-3 text-xs sm:text-sm font-bold tracking-[0.12em] sm:tracking-[0.16em] uppercase whitespace-nowrap transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! shadow-[0_10px_28px_-8px_rgba(198,155,89,0.55)] hover:shadow-[0_16px_36px_-6px_rgba(198,155,89,0.75)] hover:bg-[position:right_center] text-center">
                  {home.about.cta.label}
                </Link>
              </Magnetic>
            </Reveal>
          </div>

          {/* Right: Image Stack */}
          <div className="relative flex items-center justify-center min-h-[380px] sm:min-h-[460px] lg:min-h-[520px]">
            {/* Gold accent frame — desktop only */}
            <div className="pointer-events-none absolute -inset-2.5 hidden rounded-tl-[5.5rem] rounded-br-[5.5rem] rounded-tr-3xl rounded-bl-3xl border-2 border-[#c59b4b]/45 lg:block -z-10 translate-x-2 translate-y-2" />

            {/* Main image */}
            {introMain && (
              <div className="relative h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] w-full overflow-hidden rounded-tl-[5rem] rounded-br-[5rem] rounded-tr-2xl rounded-bl-2xl shadow-2xl group border border-[#09251b]/10 transition-transform duration-500 hover:scale-[1.02]">
                <Photo
                  src={introMain}
                  alt={home.about.mainImageAlt}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09251b]/50 via-transparent to-transparent" />
                <span className="pointer-events-none absolute top-4 left-4 bg-white/82 border border-white/90 backdrop-blur-[22px] backdrop-saturate-[1.6] text-[#09251b] text-sm font-semibold tracking-wider uppercase px-3.5 py-1.5 rounded-full shadow-md">
                  {home.about.mainImageBadge}
                </span>
              </div>
            )}

            {/* Floating secondary badge image */}
            {introSecondary && (
              <Float className="absolute -bottom-4 -left-2 sm:-bottom-6 sm:-left-4 w-44 sm:w-48 md:w-56 overflow-hidden rounded-2xl sm:rounded-3xl border-4 border-[#faf7f0] shadow-2xl group z-10 transition-transform duration-500 hover:scale-105">
                <div className="relative h-32 sm:h-40 w-full">
                  <Photo
                    src={introSecondary}
                    alt={home.about.secondaryImageAlt}
                    sizes="224px"
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="pointer-events-none absolute bottom-2 left-2 text-[11px] sm:text-xs font-semibold whitespace-nowrap bg-[#09251b]/92 text-[#c59b4b] px-3 py-1 rounded-full shadow-md border border-[#c59b4b]/30 backdrop-blur-sm">
                    {home.about.secondaryImageCaption}
                  </div>
                </div>
              </Float>
            )}

            {/* Heritage seal */}
            <span className="pointer-events-none absolute -right-2 sm:-right-3 top-6 hidden h-20 w-20 sm:h-24 sm:w-24 place-items-center rounded-full bg-[#c59b4b] text-center text-sm font-semibold uppercase leading-tight tracking-[0.2em] text-[#09251b] shadow-xl sm:grid border-2 border-[#faf7f0] transition-transform duration-500 hover:scale-110">
              {home.about.sealLines[0]}<br />{home.about.sealLines[1]}
            </span>
          </div>
        </div>
      </section>

      {/* ── Rooms & Suites ── */}
      <section className="relative isolate overflow-hidden py-8 sm:py-10 lg:py-12 bg-[#f2ebdc]/60">
        <Glows />
        <Sparkles />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            eyebrow={home.rooms.eyebrow}
            title={home.rooms.title}
            text={home.rooms.text}
          />
          <StackList className="mt-8 sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 sm:max-lg:[&>*:nth-child(3)]:hidden">
            {ROOMS.slice(0, 3).map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </StackList>
          <Reveal className="mt-8 text-center">
            <Link href={home.rooms.cta.href} className="relative z-1 inline-flex w-fit items-center justify-center gap-2 overflow-hidden rounded-full px-6 sm:px-8 py-3 text-xs sm:text-sm font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! shadow-[0_10px_28px_-8px_rgba(198,155,89,0.55)] hover:shadow-[0_16px_36px_-6px_rgba(198,155,89,0.75)] hover:bg-[position:right_center]">
              {home.rooms.cta.label}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Experiences ── */}
      <section className="relative isolate overflow-hidden py-8 sm:py-10 lg:py-12">
        <Sparkles />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            eyebrow={home.experiences.eyebrow}
            title={home.experiences.title}
            text={home.experiences.text}
          />
          <StackList className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXPERIENCES.map((item) => (
              <ExperienceCard key={item.title} item={item} />
            ))}
          </StackList>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="relative isolate overflow-hidden py-8 sm:py-10 lg:py-12 bg-[#09251b]">
        <Sparkles />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            light
            eyebrow={home.testimonials.eyebrow}
            title={home.testimonials.title}
            text={home.testimonials.text}
          />
          <div className="mt-6 sm:mt-8 w-full max-w-full overflow-hidden">
            <TestimonialSlider items={TESTIMONIALS} />
          </div>
        </div>
      </section>

      {/* ── Blog ── */}
      <section className="relative isolate overflow-hidden py-8 sm:py-10 lg:py-12 bg-[#f2ebdc]/60">
        <Sparkles />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            eyebrow={home.blog.eyebrow}
            title={home.blog.title}
            text={home.blog.text}
          />
          <StackList className="mt-8 sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 sm:max-lg:[&>*:nth-child(3)]:hidden">
            {POSTS.slice(0, 3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </StackList>
          <Reveal className="mt-8 text-center">
            <Link href={home.blog.cta.href} className="relative z-1 inline-flex w-fit items-center justify-center gap-2 overflow-hidden rounded-full px-6 sm:px-8 py-3 text-xs sm:text-sm font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! shadow-[0_10px_28px_-8px_rgba(198,155,89,0.55)] hover:shadow-[0_16px_36px_-6px_rgba(198,155,89,0.75)] hover:bg-[position:right_center]">
              {home.blog.cta.label}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
