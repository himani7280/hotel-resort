import Link from "next/link";
import { miscContent as misc } from "@/data/data";

const page = misc.notFound;

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-[#09251b] px-5 pt-24 text-center text-white">
      <div>
        <p className="font-(family-name:--font-heading) text-8xl text-[#c59b4b]">{page.code}</p>
        <h1 className="mt-4 font-(family-name:--font-heading) text-3xl">{page.heading}</h1>
        <p className="mt-3 text-white/70">{page.text}</p>
        <Link href={page.cta.href} className="mt-8 relative z-1 inline-flex w-fit items-center justify-center gap-2 overflow-hidden rounded-full font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] text-[#0b1e15]! px-6 sm:px-8 py-3 text-xs sm:text-sm shadow-lg hover:shadow-[0_16px_36px_-6px_rgba(198,155,89,0.75)] transition-all duration-300 hover:-translate-y-0.5">
          {page.cta.label}
        </Link>
      </div>
    </section>
  );
}
