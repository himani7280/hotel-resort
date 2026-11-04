import type { Metadata } from "next";
import Link from "next/link";
import { HOME, IMG } from "@/data/data";
import { FlipCard, Reveal } from "@/components/Motion";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { Sparkles } from "@/components/BgFx";
import { SectionHeading } from "@/components/SectionHeading";
import { aboutContent as about } from "@/data/data";
import { SunIcon, LeafIcon, YogaLotusIcon, ShieldCheckIcon } from "@/lib/icons";

export const metadata: Metadata = {
  title: about.metadata.title,
  description: about.metadata.description,
};

export default function AboutPage() {
  const { story, values, mission, vision, whyUs } = HOME.about;
  const [main, second, third] = story;
  const { gallery, heritage } = about;

  const valueIcons = [SunIcon, LeafIcon, YogaLotusIcon, ShieldCheckIcon];
  const missionVision = [
    { ...mission, icon: SunIcon },
    { ...vision, icon: LeafIcon },
  ];

  return (
    <>
      <PageHero
        title={about.hero.title}
        subtitle={about.hero.subtitle}
        image={IMG[about.hero.imageKey as keyof typeof IMG]}
        crumbs={about.hero.crumbs}
      />

      {/* Story Section - Header Aligned, Rich 4-Image Editorial Collage */}
      <section className="relative isolate mx-auto max-w-7xl px-4 py-4 my-3 sm:px-6 lg:px-8">
        <Sparkles />
        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left Column: Rich Editorial Architectural Gallery */}
          <div className="flex h-full flex-col gap-4">
            {/* Grand top image with arched curvature */}
            {main && (
              <div className="relative min-h-64 flex-1 sm:min-h-72 w-full overflow-hidden rounded-t-[4rem] rounded-b-2xl shadow-xl group border-2 border-[#c59b4b]/30">
                <Photo
                  src={main}
                  alt={gallery.main.alt}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-4 bg-white/82 border border-white/90 backdrop-blur-[22px] backdrop-saturate-[1.6] text-[#09251b] text-sm font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md pointer-events-none">
                  {gallery.main.badge}
                </span>
              </div>
            )}

            {/* Middle 2-image row */}
            <div className="grid grid-cols-2 gap-4">
              {second && (
                <div className="relative h-40 sm:h-48 w-full overflow-hidden rounded-2xl shadow-md group border border-[#c59b4b]/30">
                  <Photo
                    src={second}
                    alt={gallery.second.alt}
                    sizes="25vw"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute bottom-2 left-2 text-sm font-medium bg-[#09251b]/90 text-[#c59b4b] px-3 py-1 rounded-full pointer-events-none shadow border border-[#c59b4b]/20">
                    {gallery.second.badge}
                  </span>
                </div>
              )}
              {third && (
                <div className="relative h-40 sm:h-48 w-full overflow-hidden rounded-2xl shadow-md group border border-[#c59b4b]/30">
                  <Photo
                    src={third}
                    alt={gallery.third.alt}
                    sizes="25vw"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute bottom-2 left-2 text-sm font-medium bg-[#09251b]/90 text-[#c59b4b] px-3 py-1 rounded-full pointer-events-none shadow border border-[#c59b4b]/20">
                    {gallery.third.badge}
                  </span>
                </div>
              )}
            </div>

            {/* Bottom 4th stylish image */}
            <div className="relative min-h-44 flex-1 sm:min-h-52 w-full overflow-hidden rounded-2xl border-2 border-[#c59b4b]/45 shadow-xl group">
              <Photo
                src={IMG[gallery.fourth.imageKey as keyof typeof IMG]}
                alt={gallery.fourth.alt}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09251b]/90 via-[#09251b]/40 to-transparent p-3.5 sm:p-4 pointer-events-none">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white text-sm font-(family-name:--font-heading) font-medium tracking-wide">{gallery.fourth.title}</p>
                    <p className="text-[#c59b4b] text-sm uppercase tracking-wider">{gallery.fourth.subtitle}</p>
                  </div>
                  <span className="h-7 w-7 grid place-items-center rounded-full bg-[#c59b4b] text-[#09251b] text-sm font-bold shadow-md shrink-0 ml-2">
                    {gallery.fourth.mark}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Story & Philosophy - Luxury Parchment & Gold Card */}
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#faf7f2] via-[#f6efe4] to-[#ede2d0] p-7 sm:p-10 border-2 border-[#c59b4b]/35 shadow-2xl transition-all duration-500 hover:scale-[1.01] hover:shadow-3xl">
            <div className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-[#c59b4b]/15 blur-3xl" />
            <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#14593f]/10 blur-3xl" />

            <div>
              <SectionHeading eyebrow={heritage.eyebrow} title={heritage.title} />
              {/* Ultra-concise single sentence */}
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#09251b]/85 text-left">
                Founded in 2013, Suryavana is an eco-haven carved in ancient teak groves and coastal breezes for unhurried stillness and deep rejuvenation.
              </p>

              {/* Left-Right Balanced Hallmarks Grid */}
              <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-[#c59b4b]/25 text-left">
                {heritage.hallmarks.map((hallmark) => (
                  <div key={hallmark} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#09251b]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c59b4b] shrink-0" />
                    <span>{hallmark}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Section: Left-Right aligned CTAs + New Heritage Estate Image */}
            <div className="mt-5 space-y-4 border-t border-[#c59b4b]/25 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  {heritage.buttons.map((button) => (
                    <Link
                      key={button.href}
                      href={button.href}
                      className="relative z-1 inline-flex w-fit items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-2 sm:px-6 sm:py-2.5 text-xs font-bold tracking-[0.12em] sm:tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! shadow-[0_8px_20px_-6px_rgba(198,155,89,0.5)] hover:shadow-[0_14px_30px_-6px_rgba(198,155,89,0.7)] hover:bg-[position:right_center] text-center"
                    >
                      {button.label}
                    </Link>
                  ))}
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#14593f]">
                  Est. 2013 · Sanctuary
                </span>
              </div>

              {/* Bottom Architectural Estate Image */}
              <div className="relative h-64 sm:h-72 lg:h-80 w-full overflow-hidden rounded-2xl border-2 border-[#c59b4b]/35 shadow-lg group">
                <Photo
                  src={IMG.roomHeritage || IMG.woodVilla}
                  alt="Suryavana Heritage Architecture & Grounds"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09251b]/75 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 inset-x-3 flex items-center justify-between text-xs text-white">
                  <span className="bg-[#09251b]/85 border border-[#c59b4b]/30 backdrop-blur-md text-[#c59b4b] font-semibold uppercase tracking-wider px-3 py-1 rounded-full shadow">
                    Hand-Chiseled Teak & Stone
                  </span>
                  <span className="text-white/80 font-medium">Untouched Forest Canopy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative isolate mx-auto max-w-7xl px-4 py-8 my-3 sm:px-6 lg:px-8">
        <SectionHeading center eyebrow={about.missionVision.eyebrow} title={about.missionVision.title} />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {missionVision.map(({ title, text, icon: Icon }, idx) => {
            const isMission = idx === 0;
            return (
              <Reveal key={title} delay={idx * 0.15}>
                <div
                  className={`group relative h-full overflow-hidden border-2 border-[#c59b4b]/40 bg-gradient-to-br from-[#faf7f2] via-[#f7f2e8] to-[#eee4d4] p-8 sm:p-10 shadow-xl transition-all duration-500 hover:shadow-2xl hover:border-[#c59b4b] ${
                    isMission
                      ? "rounded-tl-none rounded-tr-3xl rounded-br-3xl rounded-bl-3xl"
                      : "rounded-tr-none rounded-tl-3xl rounded-bl-3xl rounded-br-3xl"
                  }`}
                >
                  {/* Decorative sharp-corner gold accent bracket */}
                  <div
                    className={`absolute top-0 ${
                      isMission ? "left-0 border-t-[4px] border-l-[4px]" : "right-0 border-t-[4px] border-r-[4px]"
                    } border-[#c59b4b] h-8 w-8`}
                  />

                  {/* Faint luxury background watermark */}
                  <span className="pointer-events-none absolute -bottom-6 -right-6 font-(family-name:--font-heading) text-9xl text-[#09251b]/5 select-none transition-transform duration-700 group-hover:scale-110">
                    {isMission ? "M" : "V"}
                  </span>

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#09251b] text-[#c59b4b] shadow-lg shadow-[#09251b]/20 ring-2 ring-[#c59b4b]/40 transition-transform duration-300 group-hover:scale-110">
                        <Icon size={26} />
                      </span>
                      <span className="rounded-full bg-[#09251b]/10 px-3.5 py-1 text-sm font-semibold uppercase tracking-[0.22em] text-[#09251b]/70 border border-[#09251b]/10">
                        {isMission ? "Our Purpose" : "Our Horizon"}
                      </span>
                    </div>

                    <h3 className="mt-6 font-(family-name:--font-heading) text-2xl sm:text-3xl font-medium text-[#09251b]">{title}</h3>
                    <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#09251b]/80 font-normal">{text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative isolate my-3 overflow-hidden bg-[#09251b] py-12 sm:py-16">
        <Sparkles />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            light
            eyebrow={about.whyUs.eyebrow}
            title={about.whyUs.title}
            text={about.whyUs.text}
          />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item, i) => {
              const WhyIcon = valueIcons[i % valueIcons.length];
              return (
                <div
                  key={item.title}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-5 sm:p-6 lg:p-5 xl:p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#c59b4b]/60 hover:shadow-[0_16px_36px_rgba(212,175,55,0.18)]"
                >
                  {/* Subtle top gold accent glow on hover */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#c59b4b] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Header: Icon & Numeral */}
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#c59b4b]/15 text-[#c59b4b] border border-[#c59b4b]/30 shadow-md transition-all duration-500 group-hover:bg-[#c59b4b] group-hover:text-[#09251b] group-hover:scale-110">
                        <WhyIcon size={22} />
                      </span>
                      <span className="font-(family-name:--font-heading) text-3xl font-light text-[#c59b4b]/35 transition-colors duration-300 group-hover:text-[#c59b4b]">
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-(family-name:--font-heading) text-xl font-medium text-white group-hover:text-[#c59b4b] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                      {item.text}
                    </p>
                  </div>

                  {/* Bottom micro accent */}
                  <div className="mt-6 flex items-center gap-1.5 text-xs xl:text-sm text-[#c59b4b]/75 group-hover:text-[#c59b4b] transition-colors duration-300 whitespace-nowrap shrink-0">
                    <span className="h-px w-4 xl:w-6 bg-[#c59b4b]/40 group-hover:w-8 xl:group-hover:w-10 transition-all duration-300 shrink-0" />
                    <span className="text-xs xl:text-sm uppercase tracking-wider xl:tracking-widest font-semibold whitespace-nowrap shrink-0">Sanctuary Detail</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values Section with Authentic SVG Icons */}
      <section className="relative isolate bg-[#f2ebdc]/60 py-4 my-3">
        <Sparkles />
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <SectionHeading
            center
            eyebrow={about.values.eyebrow}
            title={about.values.title}
            text={about.values.text}
          />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => {
              const IconComp = valueIcons[i % valueIcons.length];
              return (
                <div key={value.title} className="h-full">
                  <FlipCard
                    className="h-88 sm:h-96"
                    front={
                      <div className="group relative h-full w-full overflow-hidden rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-none rounded-bl-none bg-[#09251b]">
                        <Photo src={value.image} alt={value.title} sizes="(min-width: 1024px) 25vw, 100vw" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#09251b] via-[#09251b]/40 to-[#09251b]/10" />
                        <div className="relative flex h-full flex-col justify-between p-7 text-white">
                          <span className="font-(family-name:--font-heading) text-6xl text-[#c59b4b] drop-shadow">0{i + 1}</span>
                          <div>
                            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-[#c59b4b] transition-all duration-300 group-hover:bg-[#c59b4b] group-hover:text-[#09251b] group-hover:scale-110 shadow-md mb-3">
                              <IconComp size={20} />
                            </span>
                            <h3 className="font-(family-name:--font-heading) text-2xl font-medium leading-snug">{value.title}</h3>
                            <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-[#c59b4b]">{about.values.flipHint}</p>
                          </div>
                        </div>
                      </div>
                    }
                    back={
                      <div className="relative h-full w-full overflow-hidden rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-none rounded-bl-none bg-[#09251b]">
                        <Photo src={value.image} alt="" sizes="(min-width: 1024px) 25vw, 100vw" className="scale-125 blur-sm" />
                        <div className="absolute inset-0 bg-[#09251b]/95" />
                        <div className="relative flex h-full flex-col justify-center p-8 text-white">
                          <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-[#c59b4b] transition-all duration-300 hover:bg-[#c59b4b] hover:text-[#09251b] hover:scale-110 shadow-md mb-3">
                            <IconComp size={24} />
                          </span>
                          <h3 className="font-(family-name:--font-heading) text-2xl text-[#c59b4b]">{value.title}</h3>
                          <p className="mt-3 text-sm leading-relaxed text-white/90">{value.text}</p>
                        </div>
                      </div>
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </>
  );
}
