import * as React from "react";
import type { TargetAndTransition, Transition, Variants } from "framer-motion";
import raw from "./data.json";

/**
 * All site content lives in data/data.json (HotelResort -> fonts, themes, templateComponents, sections -> variants).
 * Edit that file to change the site; this is the only ts file that reads it.
 */
const hotel = raw.HotelResort;
const s = hotel.sections;
export const fonts = hotel.fonts;
export const templateComponents = hotel.templateComponents;
export const sections = s;

const header = s.SiteChrome.variants.HotelResortHeader1;
const footer = s.SiteChrome.variants.HotelResortFooter1;
const images = s.Media.variants.HotelResortImages1.images;
const rooms = s.Rooms.variants.HotelResortRooms1;
const motion = s.Motion.variants.HotelResortMotion1;

export type RoomCategory = "Garden" | "Ocean" | "Suite" | "Villa";

export type Room = {
  slug: string;
  name: string;
  category: RoomCategory;
  tagline: string;
  price: number;
  size: number;
  guests: number;
  bed: string;
  view: string;
  image: string;
  gallery: string[];
  amenities: string[];
  description: string[];
};

export type Experience = { title: string; text: string; back: string; image: string; href: string };

export type Testimonial = {
  name: string;
  from: string;
  stay: string;
  rating: number;
  quote: string;
  avatar?: string;
};

export type Stat = { value: number; suffix: string; label: string; decimals?: number };

export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  body: string[];
};

type Brand = { name: string; tagline: string; phone: string; email: string; address: string; hours: string[] };
type NavLink = { label: string; href: string };

export const BRAND: Brand = header.brand;
export const NAV_LINKS: NavLink[] = header.navLinks;
export const IMG: Record<keyof typeof images, string> = images;
export const ROOM_FILTERS: string[] = rooms.filters;
export const ROOMS: Room[] = rooms.rooms as Room[];
export const EXPERIENCES: Experience[] = s.Experiences.variants.HotelResortExperiences1.experiences;
export const AMENITIES: string[] = rooms.amenities;
export const TESTIMONIALS: Testimonial[] = s.Testimonials.variants.HotelResortTestimonials1.testimonials;
export const testimonialsVariant = s.Testimonials.variants.HotelResortTestimonials1;
export const STATS: Stat[] = s.Stats.variants.HotelResortStats1.stats;
export const POSTS: Post[] = s.Blog.variants.HotelResortBlog1.posts;

export const getRoom = (slug: string) => ROOMS.find((room) => room.slug === slug);
export const getPost = (slug: string) => POSTS.find((post) => post.slug === slug);

export type HomeContent = {
  heroImages: string[];
  heroPhrases: string[];
  introTitle: string;
  introText: string[];
  introImages: string[];
  parallaxImage: string;
  gallery: string[];
  dining: { eyebrow: string; title: string; text: string; images: string[]; points: string[] };
  about: {
    story: string[];
    values: { title: string; text: string; image: string }[];
    milestones: { year: string; text: string }[];
    mission: { title: string; text: string };
    vision: { title: string; text: string };
    whyUs: { title: string; text: string }[];
  };
  contact: { hours: string; mapSrc: string };
};

export const HOME: HomeContent = s.Home.variants.HotelResortHomeMedia1;

export type MotionConfig = {
  ease: [number, number, number, number];
  duration: number;
  reveal: Record<keyof typeof motion.motion.reveal, Variants>;
  stagger: { container: Variants; item: Variants };
  word: { container: Variants; item: Variants };
  stack: { topOffset: number; step: number; endScale: number; endOpacity: number };
  page: { initial: TargetAndTransition; animate: TargetAndTransition; transition: Transition };
};

export const MOTION = motion.motion as unknown as MotionConfig;

/**
 * Variants exported directly from data.json "variants" key
 */
export const VARIANTS = motion.variants as {
  hero: Record<"container" | "title" | "subtitle" | "cta", Variants>;
  fade: Variants;
  slideUp: Variants;
  slideDown: Variants;
  slideLeft: Variants;
  slideRight: Variants;
  scale: Variants;
  navbar: Variants;
  drawerItem: Variants;
  reveal: Record<keyof typeof motion.motion.reveal, Variants>;
  stagger: { container: Variants; item: Variants };
  word: { container: Variants; item: Variants };
};

export type GalleryItem = { src: string; title: string; category: string };

export type GalleryContent = {
  metadata?: { title: string; description: string };
  hero: { title: string; subtitle: string; image: string };
  intro: { eyebrow: string; title: string; text: string };
  heading?: { eyebrow: string; title: string; text: string };
  arches: { label: string; caption: string; image: string }[];
  categories: string[];
  items: GalleryItem[];
  cta: { title: string; text: string };
};

export const GALLERY: GalleryContent = s.Gallery.variants.HotelResortGallery1;


// Page copy, one variant per page/section
export const aboutContent = s.About.variants.HotelResortAboutPage1;
export const blogContent = s.Blog.variants.HotelResortBlogPage1;
export const contactContent = s.Contact.variants.HotelResortContactPage1;
export const diningContent = s.Dining.variants.HotelResortDining1;
export const homeContent = s.Home.variants.HotelResortHomeContent1;
export const miscContent = s.Misc.variants.HotelResortMisc1;
export const roomsContent = s.Rooms.variants.HotelResortRoomsPage1;
export const sharedContent = {
  site: header.site,
  navbar: header.navbar,
  footer: footer.footer,
  hero: s.Hero.variants.HotelResortHomeHero1,
};

export const faqVariant = s.Faq.variants.HotelResortFaq1;
export const ctaVariant = s.Cta.variants.HotelResortCta1;
export const heroVariants = s.Hero.variants;

// ---------------------------------------------------------------- Suryavana emblem geometry (Logo + Preloader)
export const LEG_LEFT = "M32 9 C28 22 18 38 8 56";

/** Leaflets of the left frond as [x1, y1, x2, y2]; the right frond mirrors them. */
export const LEAFLETS: [number, number, number, number][] = [
  [28.9, 17.2, 23.6, 14.8],
  [24.7, 26.0, 17.8, 23.2],
  [19.6, 35.4, 11.8, 32.2],
  [14.0, 45.5, 6.8, 42.4],
];

export const WAVE_UPPER = "M17 47 q3.75 -3.5 7.5 0 t7.5 0 t7.5 0 t7.5 0";
export const WAVE_LOWER = "M14 52.5 q3.6 -3 7.2 0 t7.2 0 t7.2 0 t7.2 0 t7.2 0";

export const SUN = { cx: 32, cy: 36.5, r: 6 };


// ---------------------------------------------------------------- First-visit intro state (Preloader -> Navbar/Hero)
let introDone = false;
const introListeners = new Set<() => void>();

export const markIntroDone = () => {
  if (introDone) return;
  introDone = true;
  introListeners.forEach((listener) => listener());
};

const subscribeToIntro = (listener: () => void) => {
  introListeners.add(listener);
  return () => {
    introListeners.delete(listener);
  };
};

/** False until the first-visit preloader has opened (or was skipped). */
export const useIntroDone = () => {
  const syncStore = React.useSyncExternalStore;
  if (typeof syncStore === "function") {
    return syncStore(
      subscribeToIntro,
      () => introDone,
      () => false,
    );
  }
  return false;
};

export default raw;
