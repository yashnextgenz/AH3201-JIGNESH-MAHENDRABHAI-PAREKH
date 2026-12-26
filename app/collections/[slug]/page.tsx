import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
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
  if (!c) return {};
  return {
    title: `${c.name} · 22K Gold`,
    description: `${c.blurb} Browse ${c.images.length} designs from JV Gold, Rajkot.`,
    alternates: { canonical: `/collections/${c.slug}` },
    openGraph: {
      title: `${c.name} · JV Gold`,
      description: c.blurb,
      url: `/collections/${c.slug}`,
      images: [{ url: c.cover, alt: `${c.name} – ${c.line}` }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${c.name} · JV Gold`,
      description: c.blurb,
      images: [c.cover],
    },
  };
}

const toneFor = (src: string) => {
  const n = src.split("/").pop() ?? "";
  if (/^(bangle|chain|ringm)/.test(n)) return "white" as const;
  if (/^(neck|drop|pin|ringw|stud)/.test(n)) return "light" as const;
  return "dark" as const;
};
const zoomFor = (src: string) => (/\/drop-/.test(src) ? 1.0 : 1);

const ARCH_PATH =
  "M 50 2.7 C 56.5 7.56 64 7.02 69 12.96 C 75.5 14.58 81.5 20.52 83.5 27 C 90 31.1 94.5 38.34 94.5 46.98 L 94.5 105.3 L 5.5 105.3 L 5.5 46.98 C 5.5 38.34 10 31.1 16.5 27 C 18.5 20.52 24.5 14.58 31 12.96 C 36 7.02 43.5 7.56 50 2.7 Z";

const ARCH_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 108' preserveAspectRatio='none'><path d='${ARCH_PATH}' fill='black'/></svg>`,
)}")`;

async function CollectionContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = COLLECTIONS.findIndex((c) => c.slug === slug);
  if (idx < 0) notFound();
  const c = COLLECTIONS[idx];
  const next = COLLECTIONS[(idx + 1) % COLLECTIONS.length];

  return (
    <main>
        {/* ---- Hero: balanced editorial layout + Mughal arch portrait ---- */}
        <section className="relative overflow-hidden bg-maroon pb-12 pt-24 text-ivory md:pb-16 md:pt-28">
          <div className="jali pointer-events-none absolute inset-0 opacity-[0.045]" aria-hidden />
          <div
            className="pointer-events-none absolute right-[8%] top-1/2 h-[360px] w-[360px] -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
            aria-hidden
          />

          <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <Link href="/#collections" className="link-line label mb-6 text-champagne">
                  <ArrowLeft size={14} strokeWidth={1.5} /> All collections
                </Link>

                <div className="flex items-center gap-2.5 text-champagne">
                  <span className="font-display text-sm italic text-gold">0{idx + 1}</span>
                  <span className="text-gold/60" aria-hidden>·</span>
                  <span className="label">{c.line}</span>
                </div>
                <Lines
                  as="h1"
                  immediate
                  className="mt-4 font-display text-[clamp(2.6rem,5.5vw,4.75rem)] font-medium leading-[0.98]"
                >
                  <>{c.name}</>
                </Lines>
                <FadeUp immediate delay={0.3} className="mt-5 max-w-md">
                  <p className="leading-[1.8] text-ivory/80">{c.blurb}</p>
                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <a
                      href={links.wa(`Hello, I would like to enquire about your ${c.name} collection.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold label"
                    >
                      <MessageCircle size={15} strokeWidth={1.5} /> Enquire on WhatsApp
                    </a>
                    <span className="border border-gold/35 px-4 py-2.5 font-label text-[0.65rem] uppercase tracking-[0.22em] text-champagne">
                      {c.images.length} Designs
                    </span>
                  </div>
                </FadeUp>
              </div>

              {/* Framed portrait in Mughal scalloped arch with gold lotus & mandala illustrations */}
              <FadeUp immediate delay={0.18} className="relative mx-auto w-[85%] max-w-[360px] lg:col-span-6 lg:ml-auto lg:w-full lg:max-w-[400px]">
                {/* Subtle heritage mandala halo behind the arch */}
                <svg
                  viewBox="0 0 240 240"
                  className="pointer-events-none absolute -right-12 -top-12 -z-10 h-64 w-64 text-gold/15 md:h-72 md:w-72"
                  fill="none"
                  aria-hidden
                >
                  <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 4" />
                  <circle cx="120" cy="120" r="88" stroke="currentColor" strokeWidth="0.7" />
                  {Array.from({ length: 12 }, (_, i) => (
                    <path
                      key={i}
                      d="M120 12 C128 36 128 52 120 72 C112 52 112 36 120 12 Z"
                      transform={`rotate(${i * 30} 120 120)`}
                      stroke="currentColor"
                      strokeWidth="0.8"
                    />
                  ))}
                </svg>

                <Tilt max={4}>
                  <div className="relative">
                    <div
                      style={{
                        maskImage: ARCH_MASK,
                        WebkitMaskImage: ARCH_MASK,
                        maskSize: "100% 100%",
                        WebkitMaskSize: "100% 100%",
                        maskRepeat: "no-repeat",
                        WebkitMaskRepeat: "no-repeat",
                      }}
                    >
                      <ImageReveal>
                        <Photo
                          src={c.cover}
                          alt={`${c.name} – ${c.line}`}
                          tone={c.tone}
                          zoom={c.zoom * 1.02}
                          pos={c.pos}
                          className="aspect-[4/4.2]"
                          sizes="(min-width:1024px) 32vw, 85vw"
                          priority
                        />
                      </ImageReveal>
                    </div>
                    <svg
                      viewBox="0 0 100 108"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                      fill="none"
                      aria-hidden
                    >
                      <path d={ARCH_PATH} stroke="#D6BD8B" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
                    </svg>

                    {/* Gold lotus botanical illustration — bottom left */}
                    <svg
                      viewBox="0 0 90 120"
                      className="pointer-events-none absolute -bottom-3 -left-6 z-10 h-28 w-auto text-champagne/80 md:-left-8 md:h-32"
                      fill="none"
                      aria-hidden
                    >
                      <path d="M48 116c0-28-6-54-18-76" stroke="currentColor" strokeWidth="1.15" />
                      <path d="M30 40c-11-5-18-14-18-24 10 2 18 10 18 24Z" stroke="currentColor" strokeWidth="1.15" fill="#380D19" fillOpacity="0.82" />
                      <path d="M30 40c4-13 13-22 22-24-2 11-10 20-22 24Z" stroke="currentColor" strokeWidth="1.15" fill="#380D19" fillOpacity="0.82" />
                      <path d="M30 40c-4-14 0-27 7-34 5 9 4 21-7 34Z" stroke="currentColor" strokeWidth="1.15" fill="#380D19" fillOpacity="0.82" />
                      <path d="M41 74c-12-4-21-11-24-20 11 1 20 8 24 20Z" stroke="currentColor" strokeWidth="1" fill="#380D19" fillOpacity="0.7" />
                      <path d="M45 94c9-7 14-16 14-25-8 4-13 13-14 25Z" stroke="currentColor" strokeWidth="1" fill="#380D19" fillOpacity="0.7" />
                    </svg>

                    {/* Gold lotus botanical illustration — bottom right */}
                    <svg
                      viewBox="0 0 90 120"
                      className="pointer-events-none absolute -bottom-3 -right-5 z-10 h-28 w-auto text-champagne/80 md:-right-7 md:h-32"
                      fill="none"
                      aria-hidden
                    >
                      <path d="M42 116c0-26 6-50 17-70" stroke="currentColor" strokeWidth="1.15" />
                      <path d="M59 46c11-5 18-14 18-24-10 2-18 10-18 24Z" stroke="currentColor" strokeWidth="1.15" fill="#380D19" fillOpacity="0.82" />
                      <path d="M59 46c-4-13-13-22-22-24 2 11 10 20 22 24Z" stroke="currentColor" strokeWidth="1.15" fill="#380D19" fillOpacity="0.82" />
                      <path d="M59 46c4-14 0-27-7-34-5 9-4 21 7 34Z" stroke="currentColor" strokeWidth="1.15" fill="#380D19" fillOpacity="0.82" />
                      <path d="M49 82c12-4 19-11 22-19-10 1-18 7-22 19Z" stroke="currentColor" strokeWidth="1" fill="#380D19" fillOpacity="0.7" />
                    </svg>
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
  );
}

export default function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  return (
    <>
      <Header home={false} />
      <Suspense fallback={<main className="min-h-screen bg-maroon" />}>
        <CollectionContent params={params} />
      </Suspense>
      <Footer home={false} />
    </>
  );
}
