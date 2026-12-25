import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Ornament from "@/components/Ornament";
import Photo from "@/components/Photo";
import { FadeUp, ImageReveal, Lines, Parallax, Tilt } from "@/components/motion";
import { COLLECTIONS, links } from "@/lib/site";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = COLLECTIONS.find((x) => x.slug === slug);
  return c ? { title: c.name, description: c.blurb, openGraph: { images: [{ url: c.cover }] } } : {};
}

const toneFor = (src: string) => {
  const n = src.split("/").pop() ?? "";
  if (/^(bangle|chain|ringm)/.test(n)) return "white" as const;
  if (/^(neck|drop|pin|ringw)/.test(n)) return "light" as const;
  return "dark" as const;
};
const zoomFor = (src: string) => (/\/drop-/.test(src) ? 1.0 : 1);

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const idx = COLLECTIONS.findIndex((c) => c.slug === slug);
  if (idx < 0) notFound();
  const c = COLLECTIONS[idx];
  const next = COLLECTIONS[(idx + 1) % COLLECTIONS.length];

  return (
    <>
      <Header home={false} />
      <main>
        {/* ---- Hero: framed portrait + royal typography ---- */}
        <section className="relative overflow-hidden bg-maroon pb-16 pt-28 text-ivory md:pb-32 md:pt-48">
          <div className="jali pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden />
          <div
            className="pointer-events-none absolute -right-[16%] top-[-6%] hidden aspect-square w-[52vw] rounded-full border border-gold/15 lg:block"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-[6%] top-[4%] hidden aspect-square w-[38vw] rounded-full border border-gold/10 lg:block"
            aria-hidden
          />

          <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
            <Link href="/#collections" className="link-line label text-champagne">
              <ArrowLeft size={14} strokeWidth={1.5} /> All collections
            </Link>

            <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-4 text-champagne">
                  <span className="font-display text-sm italic text-gold">0{idx + 1}</span>
                  <Ornament color="#D6BD8B" />
                  <span className="label">{c.line}</span>
                </div>
                <Lines
                  as="h1"
                  immediate
                  className="mt-6 font-display text-[clamp(3.1rem,8.6vw,6.8rem)] font-medium leading-[0.95]"
                >
                  <>{c.name}</>
                </Lines>
                <FadeUp immediate delay={0.35} className="mt-8 max-w-md">
                  <p className="leading-[1.9] text-ivory/80">{c.blurb}</p>
                  <div className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-4">
                    <a
                      href={links.wa(`Hello, I would like to enquire about your ${c.name} collection.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold label"
                    >
                      <MessageCircle size={15} strokeWidth={1.5} /> Enquire on WhatsApp
                    </a>
                    <span className="label text-gold">{c.images.length} Designs</span>
                  </div>
                </FadeUp>
              </div>

              {/* framed portrait, palace-arch silhouette */}
              <FadeUp immediate delay={0.2} className="relative mx-auto w-[78%] max-w-[380px] lg:col-span-5 lg:ml-auto lg:w-full lg:max-w-[440px]">
                <Tilt max={5}>
                  <div className="relative">
                    <div className="absolute -inset-3 rounded-t-[999px] border border-gold/50 md:-inset-4" aria-hidden />
                    <ImageReveal className="rounded-t-[999px]">
                      <Photo
                        src={c.cover}
                        alt={`${c.name} – ${c.line}`}
                        tone={c.tone}
                        zoom={c.zoom * 1.02}
                        pos={c.pos}
                        className="aspect-[4/5.1] rounded-t-[999px] ring-1 ring-gold/60"
                        sizes="(min-width:1024px) 35vw, 70vw"
                      />
                    </ImageReveal>
                    <span className="absolute -bottom-3 -right-3 flex h-20 w-20 items-center justify-center rounded-full border border-gold/60 bg-maroon md:h-24 md:w-24">
                      <span className="text-center font-display text-[0.65rem] italic leading-tight text-champagne">
                        Est. in
                        <br />
                        Gold
                      </span>
                    </span>
                  </div>
                </Tilt>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* ---- Gallery ---- */}
        <section className="relative bg-ivory py-14 md:py-28">
          <div className="mx-auto max-w-[1500px] px-5 md:px-10">
            <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-4 text-gold-deep">
                  <span className="label">The Gallery</span>
                  <Ornament />
                </div>
                <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-none text-maroon">
                  Every design, <em className="italic text-wine">one by one.</em>
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-espresso/70">
                Touch any piece to send a direct enquiry on WhatsApp &mdash; we reply personally with availability
                and detail.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {c.images.map((src, i) => {
                const tone = toneFor(src);
                const label = `${c.name} · Design ${String(i + 1).padStart(2, "0")}`;
                return (
                  <a
                    key={src}
                    href={links.wa(`Hello, I would like to enquire about: ${label}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Enquire"
                    className="group relative block"
                    aria-label={`Enquire about ${label} on WhatsApp`}
                  >
                    <div className="relative">
                      {/* corner brackets, museum-display style */}
                      <span className="pointer-events-none absolute -left-1 -top-1 h-5 w-5 border-l border-t border-gold/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                      <span className="pointer-events-none absolute -right-1 -top-1 h-5 w-5 border-r border-t border-gold/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                      <span className="pointer-events-none absolute -bottom-1 -left-1 h-5 w-5 border-b border-l border-gold/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                      <span className="pointer-events-none absolute -bottom-1 -right-1 h-5 w-5 border-b border-r border-gold/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />

                      <Photo
                        src={src}
                        alt={label}
                        tone={tone}
                        zoom={zoomFor(src)}
                        className="aspect-[4/5] shadow-[0_1px_0_rgba(184,149,91,0.3)] ring-1 ring-gold/25 transition-shadow duration-500 group-hover:shadow-[0_18px_34px_rgba(56,13,25,0.22)] group-hover:ring-gold/60"
                        imgClassName="transition-transform duration-[1400ms] ease-[var(--ease-royal)] group-hover:!scale-[1.06]"
                        sizes="(min-width:1024px) 24vw, (min-width:768px) 32vw, 48vw"
                      />

                      {/* permanent scrim for always-legible caption */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/92 via-espresso/10 via-40% to-transparent" />

                      <span className="pointer-events-none absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-gold/70 bg-maroon font-display text-xs italic text-champagne shadow-[0_2px_8px_rgba(33,23,22,0.45)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 sm:p-3.5">
                        <span className="label whitespace-nowrap !text-[0.56rem] !tracking-[0.18em] text-ivory sm:!text-[0.62rem] sm:!tracking-[0.32em]">
                          Design {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="label flex shrink-0 translate-y-5 items-center gap-1.5 !text-[0.58rem] text-champagne opacity-0 transition-all duration-500 ease-[var(--ease-royal)] group-hover:translate-y-0 group-hover:opacity-100 max-md:translate-y-0 max-md:opacity-100">
                          <MessageCircle size={12} strokeWidth={1.5} /> <span className="hidden sm:inline">Enquire</span>
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---- Next collection: framed preview, not a bare link ---- */}
        <section className="relative overflow-hidden bg-burgundy py-16 text-ivory md:py-32">
          <div className="jali pointer-events-none absolute inset-0 opacity-[0.04]" aria-hidden />
          <div className="relative mx-auto grid max-w-[1500px] gap-12 px-5 md:px-10 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-4 text-champagne">
                <span className="label">Continue Browsing</span>
                <Ornament color="#D6BD8B" />
              </div>
              <Link href={`/collections/${next.slug}`} data-cursor="Next" className="group mt-6 block">
                <span className="label text-gold">0{((idx + 1) % COLLECTIONS.length) + 1} · {next.line}</span>
                <h2 className="mt-4 inline-flex items-baseline gap-5 font-display text-[clamp(2.8rem,7vw,5.6rem)] font-medium leading-[0.95] text-ivory transition-colors duration-500 group-hover:text-champagne">
                  {next.name}
                  <ArrowRight
                    size={34}
                    strokeWidth={1.1}
                    className="hidden shrink-0 translate-y-1 text-gold transition-transform duration-700 ease-[var(--ease-royal)] group-hover:translate-x-3 md:inline-block"
                  />
                </h2>
              </Link>
              <p className="mt-6 max-w-sm leading-[1.9] text-ivory/75">{next.blurb}</p>
            </div>

            <Parallax amount={22} className="lg:col-span-6">
              <Link href={`/collections/${next.slug}`} data-cursor="Next" className="group relative mx-auto block w-[72%] max-w-[360px] lg:ml-auto lg:w-full lg:max-w-[420px]">
                <Tilt max={6}>
                  <div className="relative">
                    <div className="absolute -inset-3 border border-gold/50 md:-inset-4" aria-hidden />
                    <ImageReveal>
                      <Photo
                        src={next.cover}
                        alt={next.name}
                        tone={next.tone}
                        zoom={next.zoom}
                        pos={next.pos}
                        className="aspect-[4/5] ring-1 ring-gold/60"
                        imgClassName="transition-transform duration-[1400ms] ease-[var(--ease-royal)] group-hover:!scale-[1.07]"
                        sizes="(min-width:1024px) 32vw, 70vw"
                      />
                    </ImageReveal>
                  </div>
                </Tilt>
              </Link>
            </Parallax>
          </div>
        </section>
      </main>
      <Footer home={false} />
    </>
  );
}
