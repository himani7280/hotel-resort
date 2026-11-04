import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, getPost } from "@/data/data";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { blogContent as blog } from "@/data/data";

export const generateStaticParams = () => POSTS.map((post) => ({ slug: post.slug }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return { title: post?.title ?? blog.detail.fallbackTitle, description: post?.excerpt };
}

export default async function BlogDetailsPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const index = POSTS.findIndex((item) => item.slug === post.slug);
  const next = POSTS[(index + 1) % POSTS.length];
  const recent = POSTS.filter((item) => item.slug !== post.slug).slice(0, 6);

  return (
    <>
      <PageHero
        title={post.title}
        subtitle={post.date}
        image={post.image}
        crumbs={[blog.detail.blogCrumb, { label: post.category }]}
      />

      <section className="relative isolate mx-auto grid max-w-7xl gap-8 px-4 py-4 my-3 sm:px-6 lg:grid-cols-[1fr_360px] lg:gap-10 lg:px-8">
        <article className="flex flex-col justify-between">
          <div>
            <Reveal dir="zoom" className="group relative h-60 sm:h-80 md:h-[380px] lg:h-[420px] overflow-hidden rounded-2xl sm:rounded-3xl border border-[#09251b]/10 shadow-lg">
              <Photo src={post.image} alt={post.title} sizes="(min-width: 1024px) 60vw, 100vw" />
            </Reveal>
            <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-5 text-base sm:text-[1.02rem] leading-relaxed text-[#0a1c15]/85 font-normal">
              {post.body.map((paragraph, i) => (
                <Reveal key={paragraph}>
                  <p className={i === 0 ? "first-letter:float-left first-letter:mr-3.5 first-letter:font-(family-name:--font-heading) first-letter:text-5xl sm:first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-[#14593f]" : ""}>
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          {next && (
            <Reveal className="mt-8 pt-4 border-t border-[#09251b]/10">
              <Link href={`/blog/${next.slug}`} className="group flex items-center justify-between gap-4 rounded-xl sm:rounded-2xl bg-[#09251b] p-4 sm:p-5 text-white transition hover:bg-[#14593f]">
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-widest text-[#c59b4b] font-semibold">{blog.detail.nextStory}</span>
                  <span className="mt-1 block font-(family-name:--font-heading) text-base sm:text-xl truncate">{next.title}</span>
                </span>
                <span className="text-xl sm:text-2xl transition-transform group-hover:translate-x-2 shrink-0">{blog.detail.nextArrow}</span>
              </Link>
            </Reveal>
          )}
        </article>

        {/* Sticky Sidebar on Desktop */}
        <aside className="lg:sticky lg:top-24 h-fit">
          <div className="rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 border border-[#09251b]/10 shadow-lg shadow-[#09251b]/5">
            <h2 className="font-(family-name:--font-heading) text-xl sm:text-2xl font-medium text-[#09251b]">{blog.detail.recentTitle}</h2>
            <ul className="mt-4 divide-y divide-[#09251b]/10">
              {recent.map((item) => (
                <li key={item.slug} className="py-3.5 first:pt-0 last:pb-0">
                  <Link href={`/blog/${item.slug}`} className="group flex gap-3 sm:gap-3.5">
                    <span className="group relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-xl border border-[#09251b]/10">
                      <Photo src={item.image} alt="" sizes="80px" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#c59b4b]">{item.category}</span>
                      <span className="mt-0.5 block truncate text-xs sm:text-sm font-semibold leading-snug text-[#09251b] transition-colors group-hover:text-[#14593f]">{item.title}</span>
                      <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#0a1c15]/65">{item.excerpt}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </>
  );
}
