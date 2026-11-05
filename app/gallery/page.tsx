import type { Metadata } from "next";
import { GALLERY } from "@/data/data";
import { GalleryExplorer } from "@/components/GalleryExplorer";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";


export const metadata: Metadata = {
  title: GALLERY.metadata?.title ?? "Gallery | Suryavana Hotel & Resort",
  description: GALLERY.metadata?.description ?? "Visual impressions of Suryavana Hotel & Resort: Sunrise, Waters, Forest, Stays, and Botanical Table.",
};

export default function GalleryPage() {
  const { hero, categories, items, heading, intro } = GALLERY;
  const sectionHeading = heading ?? intro;

  return (
    <>
      <PageHero title={hero.title} subtitle={hero.subtitle} image={hero.image} crumbs={[{ label: "Gallery" }]} />

      <section className="relative isolate py-4 my-3">

        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            eyebrow={sectionHeading.eyebrow}
            title={sectionHeading.title}
            text={sectionHeading.text}
          />
          <Reveal className="mt-8">
            <GalleryExplorer items={items} categories={categories} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
