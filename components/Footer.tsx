"use client";

import Link from "next/link";
import { BRAND } from "@/data/data";
import { sharedContent as shared } from "@/data/data";
import { Logo } from "./Logo";
import { Sparkles } from "./BgFx";
import { PhoneIcon, MailIcon, InstagramIcon, FacebookIcon, YouTubeIcon, LinkedInIcon } from "@/lib/icons";

const { footer, site } = shared;


const SOCIAL_ICONS = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YouTubeIcon,
  linkedin: LinkedInIcon,
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#09251b]/20 bg-[#061a12] pb-6 pt-10 text-center text-white/80">
      <div className="pointer-events-none absolute -right-32 -top-32 h-[20rem] w-[20rem] rounded-full bg-[#c59b4b]/10 blur-[90px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[20rem] w-[20rem] rounded-full bg-[#14593f]/15 blur-[90px]" />
      <Sparkles />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
        {/* Clickable Logo with redirect to Home */}
        <Link href="/" aria-label="Suryavana Home" className="inline-flex items-center justify-center transition-transform duration-300 hover:scale-105 focus:outline-none">
          <Logo light size="lg" />
        </Link>

        {/* Contact info: Phone & Email with separator */}
        <div className="mt-4 flex flex-col items-center justify-center gap-2 text-sm sm:flex-row sm:gap-4">
          <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`} className="inline-flex items-center justify-center gap-2 transition-colors hover:text-[#c59b4b]">
            <PhoneIcon size={15} className="text-[#c59b4b]" />
            <span>{BRAND.phone}</span>
          </a>
          <span className="hidden h-4 w-px bg-white/25 sm:block" aria-hidden="true" />
          <a href={`mailto:${BRAND.email}`} className="inline-flex items-center justify-center gap-2 transition-colors hover:text-[#c59b4b]">
            <MailIcon size={15} className="text-[#c59b4b]" />
            <span>{BRAND.email}</span>
          </a>
        </div>

        {/* Physical Address */}
        <p className="mx-auto mt-2.5 max-w-2xl text-center text-xs sm:text-sm text-white/70">{BRAND.address}</p>

        {/* Navigation Links */}
        <nav aria-label="Footer Navigation" className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium">
          {footer.links.map((link) => (
            <Link key={link.href} href={link.href} className="text-white/80 transition-colors hover:text-[#c59b4b]">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Social Links */}
        <p className="mt-5 text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#c59b4b]">{footer.followLabel}</p>
        <div className="mt-2.5 mb-6 flex items-center justify-center gap-2.5">
          {footer.socials.map((item) => {
            const Icon = SOCIAL_ICONS[item.key as keyof typeof SOCIAL_ICONS];
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="grid h-8.5 w-8.5 place-items-center rounded-full border border-white/20 text-white/80 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c59b4b] hover:bg-[#c59b4b] hover:text-[#09251b]"
              >
                <Icon size={15} />
              </a>
            );
          })}
        </div>

        {/* Copyright */}
        <div className="w-full border-t border-white/10 pt-4 text-center text-xs text-white/50">
          <p>© {new Date().getFullYear()} {site.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
