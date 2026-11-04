import type { Metadata } from "next";
import { BRAND, IMG } from "@/data/data";
import { ContactForm } from "@/components/Forms";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/PageHero";
import { Sparkles } from "@/components/BgFx";
import { MapPinIcon, PhoneIcon, MailIcon } from "@/lib/icons";
import { CtaNewsletter } from "@/components/CtaNewsletter";
import { contactContent as content } from "@/data/data";

const page = content.contact;

export const metadata: Metadata = {
  title: page.metadata.title,
  description: page.metadata.description,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title={page.hero.title}
        subtitle={page.hero.subtitle}
        image={IMG[page.hero.imageKey as keyof typeof IMG]}
        crumbs={page.hero.crumbs}
      />

      {/* Main Contact Section - Header Aligned, 12px Top/Bottom Spacing */}
      <section className="relative isolate mx-auto max-w-7xl px-4 py-4 my-3 sm:px-6 lg:px-8">
        <Sparkles />
        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Left Column: Contact Form */}
          <Reveal dir="left" className="flex h-full flex-col justify-between rounded-3xl bg-white p-6 shadow-xl shadow-[#09251b]/10 sm:p-10 border border-[#09251b]/10">
            <div>
              <span className="inline-block whitespace-nowrap text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] sm:tracking-[0.25em] text-[#c59b4b]">{page.form.eyebrow}</span>
              <h2 className="mt-2 mb-4 font-(family-name:--font-heading) text-2xl font-medium text-[#09251b] sm:text-3xl lg:text-[2.25rem]">{page.form.heading}</h2>
              <p className="mb-6 text-sm leading-relaxed text-[#53685e]">
                {page.form.intro}
              </p>
              <ContactForm />
            </div>
          </Reveal>

          {/* Right Column: Contact Details & Map - Equal Height Aligned */}
          <div className="flex h-full flex-col justify-between gap-6">
            <Reveal dir="right" className="rounded-3xl bg-[#09251b] p-6 text-white shadow-xl sm:p-8 border border-[#c59b4b]/30">
              <span className="inline-block whitespace-nowrap text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] sm:tracking-[0.25em] text-[#c59b4b]">{page.concierge.eyebrow}</span>
              <h3 className="mt-1 font-(family-name:--font-heading) text-2xl sm:text-3xl">{page.concierge.heading}</h3>
              
              <div className="mt-4 space-y-3.5 text-sm text-white/85">
                <div className="flex items-start gap-3 group">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/10 text-[#c59b4b] transition-all duration-300 group-hover:bg-[#c59b4b] group-hover:text-[#09251b] group-hover:scale-110 shrink-0 shadow-sm mt-0.5">
                    <MapPinIcon size={16} />
                  </span>
                  <p className="mt-1 transition-colors group-hover:text-white">{BRAND.address}</p>
                </div>
                <div className="flex items-center gap-3 group">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/10 text-[#c59b4b] transition-all duration-300 group-hover:bg-[#c59b4b] group-hover:text-[#09251b] group-hover:scale-110 shrink-0 shadow-sm">
                    <PhoneIcon size={16} />
                  </span>
                  <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-[#c59b4b] font-medium">
                    {BRAND.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3 group">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/10 text-[#c59b4b] transition-all duration-300 group-hover:bg-[#c59b4b] group-hover:text-[#09251b] group-hover:scale-110 shrink-0 shadow-sm">
                    <MailIcon size={16} />
                  </span>
                  <a href={`mailto:${BRAND.email}`} className="transition-colors hover:text-[#c59b4b] font-medium">
                    {BRAND.email}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal dir="right" delay={0.2} className="relative flex-1 min-h-[320px] overflow-hidden rounded-3xl shadow-2xl border-2 border-[#c59b4b]/45 group bg-[#061811]">
              {/* Map Iframe with Resort Emerald & Amber Theme Color Styling */}
              <iframe
                title={page.map.title}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(BRAND.address)}&z=15&output=embed`}
                className="h-full min-h-[320px] w-full border-0 [filter:invert(92%)_hue-rotate(100deg)_brightness(78%)_contrast(125%)_saturate(165%)] transition-all duration-700 group-hover:[filter:invert(92%)_hue-rotate(100deg)_brightness(85%)_contrast(125%)_saturate(165%)]"
                loading="lazy"
              />

              {/* Theme Color Ambient Overlays */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09251b]/80 via-transparent to-[#09251b]/30" />
              <div className="pointer-events-none absolute inset-0 mix-blend-color bg-[#09251b]/20" />

              {/* Sanctuary Location Theme Badge */}
              <div className="absolute top-3.5 left-3.5 bg-[#09251b]/90 border border-[#c59b4b]/40 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#c59b4b] shadow-lg flex items-center gap-2 pointer-events-none">
                <span className="h-2 w-2 rounded-full bg-[#c59b4b] animate-pulse" />
                <span>Suryavana Sanctuary Grounds</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>


      {/* Suryavana Circle Newsletter CTA Section */}
      <CtaNewsletter />
    </>
  );
}
