import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ROOMS, getRoom } from "@/data/data";
import { RoomCard } from "@/components/Cards";
import { Reveal, Stagger, StackList, StaggerItem } from "@/components/Motion";
import { PageHero } from "@/components/PageHero";
import { RoomGallery } from "@/components/RoomGallery";
import { SectionHeading } from "@/components/SectionHeading";
import { getAmenityIcon } from "@/lib/icons";
import { roomsContent as content } from "@/data/data";

export const generateStaticParams = () => ROOMS.map((room) => ({ slug: room.slug }));

export async function generateMetadata({ params }: PageProps<"/rooms/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoom(slug);
  return { title: room?.name ?? content.detail.fallbackTitle };
}

export default async function RoomDetailsPage({ params }: PageProps<"/rooms/[slug]">) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();

  const { detail } = content;
  const related = ROOMS.filter((item) => item.slug !== room.slug).slice(0, 3);
  const facts = [
    { label: detail.facts.size.label, value: `${room.size} ${detail.facts.size.unit}` },
    { label: detail.facts.guests.label, value: `${detail.facts.guests.prefix}${room.guests}` },
    { label: detail.facts.bed.label, value: room.bed },
    { label: detail.facts.view.label, value: room.view },
  ];

  return (
    <>
      <PageHero
        title={room.name}
        subtitle={room.tagline}
        image={room.image}
        crumbs={[detail.roomsCrumb, { label: room.name }]}
      />

      <section className="relative isolate mx-auto grid max-w-7xl gap-8 px-4 py-4 my-3 sm:px-6 lg:grid-cols-[1fr_360px] lg:gap-10 lg:px-8">
        <div>
          <Reveal>
            <RoomGallery images={[room.image, ...room.gallery]} name={room.name} />
          </Reveal>

          <Stagger className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 items-stretch">
            {facts.map((fact) => (
              <StaggerItem key={fact.label} className="h-full">
                <div className="flex h-full min-h-[96px] sm:min-h-[104px] flex-col items-center justify-center rounded-2xl bg-white px-3 py-4 text-center shadow-md shadow-[#09251b]/5 border border-[#09251b]/5 transition-all duration-300 hover:border-[#c59b4b]/40 hover:shadow-lg">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#53685e]">{fact.label}</p>
                  <p className="mt-1 font-(family-name:--font-heading) text-sm sm:text-base md:text-lg font-medium text-[#09251b] whitespace-nowrap overflow-hidden text-ellipsis max-w-full">
                    {fact.value}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-12 space-y-4 leading-relaxed text-[#53685e]">
            <h2 className="font-(family-name:--font-heading) text-2xl sm:text-3xl lg:text-[2.25rem] font-medium text-[#09251b]">{detail.aboutTitle}</h2>
            {room.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <div className="mt-10">
            <Reveal>
              <h2 className="font-(family-name:--font-heading) text-2xl sm:text-3xl lg:text-[2.25rem] font-medium text-[#09251b]">{detail.amenitiesTitle}</h2>
            </Reveal>
            <Stagger className="mt-5 grid gap-3 sm:grid-cols-2">
              {room.amenities.map((amenity) => {
                const IconComp = getAmenityIcon(amenity);
                return (
                  <StaggerItem key={amenity}>
                    <p className="group flex items-center gap-3.5 rounded-xl bg-white px-4 py-3 text-sm text-[#09251b] shadow-sm border border-[#09251b]/5 transition-all duration-300 hover:border-[#c59b4b]/50 hover:shadow-md">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-[#c59b4b]/15 text-[#c59b4b] shrink-0 transition-all duration-300 group-hover:bg-[#c59b4b] group-hover:text-[#09251b] group-hover:scale-110 shadow-sm">
                        <IconComp size={16} />
                      </span>
                      <span className="font-medium transition-colors group-hover:text-[#14593f]">{amenity}</span>
                    </p>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>

        <aside>
          <Reveal dir="right" className="sticky top-28 rounded-3xl bg-[#09251b] p-8 text-white shadow-2xl shadow-[#09251b]/30 sm:p-10">
            <p className="text-sm uppercase tracking-[0.3em] text-[#c59b4b]">{detail.priceFrom}</p>
            <p className="mt-2 font-(family-name:--font-heading) text-5xl">
              {detail.priceCurrency}{room.price.toLocaleString(detail.priceLocale)}
              <span className="text-base text-white/60">{detail.priceUnit}</span>
            </p>
            <p className="mt-3 text-sm text-white/70">{detail.priceNote}</p>
            <Link
              href={detail.enquire.href}
              className="relative z-1 inline-flex items-center justify-center gap-[0.65rem] overflow-hidden rounded-full px-[2.2rem] transition-[translate,scale,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] before:content-[''] before:absolute before:top-0 before:-left-[120%] before:w-full before:h-full before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)] before:-skew-x-20 before:transition-[left] before:duration-700 before:ease-in-out before:z-2 before:pointer-events-none hover:before:left-[120%] border border-white/35 bg-[linear-gradient(135deg,#c69b59_0%,#e2be82_50%,#c69b59_100%)] bg-[length:200%_auto] text-[#0b1e15]! hover:shadow-[0_16px_36px_-6px_rgba(198,155,89,0.75)] hover:bg-[position:right_center] mt-7 flex w-full items-center justify-center whitespace-nowrap py-4 text-center text-sm font-bold uppercase tracking-[0.16em] shadow-xl hover:shadow-[#c59b4b]/25"
            >
              {detail.enquire.label}
            </Link>
            <Link
              href={detail.reservations.href}
              className="mt-3.5 flex w-full items-center justify-center rounded-full border border-white/25 bg-white/5 py-3.5 text-center text-sm font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-all duration-300 hover:border-[#c59b4b] hover:bg-[#c59b4b] hover:text-[#09251b] shadow-md"
            >
              {detail.reservations.label}
            </Link>
          </Reveal>
        </aside>
      </section>

      <section className="bg-[#f2ebdc]/60 py-6 my-3">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading center eyebrow={detail.related.eyebrow} title={detail.related.title} />
          <StackList className="mt-12 sm:grid sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 sm:max-lg:[&>*:nth-child(3)]:hidden">
            {related.map((item) => (
              <RoomCard key={item.slug} room={item} />
            ))}
          </StackList>
        </div>
      </section>
    </>
  );
}
