import { ArrowUpRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import Photo from "./Photo";
import Ornament from "./Ornament";
import { FadeUp, ImageReveal, Lines } from "./motion";
import { COLLECTIONS, links } from "@/lib/site";

const layout = [
  "lg:col-span-5 lg:row-span-2",
  "lg:col-span-7",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-4 lg:row-span-2",
  "lg:col-span-8",
];
const heights = [
  "aspect-[4/4.3] lg:aspect-auto",
  "aspect-[4/4.3] lg:aspect-auto",
  "aspect-[4/4.3] lg:aspect-auto",
  "aspect-[4/4.3] lg:aspect-auto",
  "aspect-[4/4.3] lg:aspect-auto",
  "aspect-[4/4.3] lg:aspect-auto",
];

export default function Collections() {
  return (
    <section id="collections" className="relative bg-cream py-16 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="mb-10 grid items-end gap-6 md:mb-20 md:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FadeUp>
              <div className="flex items-center gap-4 text-gold-deep">
                <span className="label">Collections</span>
                <Ornament />
              </div>
            </FadeUp>
            <Lines className="mt-6 font-display text-[clamp(2.7rem,6vw,5.4rem)] font-medium leading-[0.98] text-maroon">
              <>Explore Our</>
              <>
                <em className="font-normal italic text-wine">Collections</em>
              </>
            </Lines>
          </div>
          <FadeUp delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.95rem] leading-[1.9] text-espresso/85">
              Six chapters of gold, each with its own character. Browse every design and enquire about the
              pieces you love.
            </p>
          </FadeUp>
        </div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[310px] lg:gap-6">
          {COLLECTIONS.map((c, i) => (
            <Link
              key={c.slug}
              href={`/collections/${c.slug}`}
              data-cursor="Explore"
              className={`group relative flex flex-col overflow-hidden bg-espresso ${layout[i]} ${heights[i]} ${
                i === 0 || i === 4 ? "md:col-span-1" : ""
              }`}
            >
              <ImageReveal className="absolute inset-0">
                <Photo
                  src={c.cover}
                  alt={`${c.name} – ${c.line}`}
                  tone={c.tone}
                  zoom={c.zoom}
                  pos={c.pos}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-[1600ms] ease-[var(--ease-royal)] group-hover:!scale-[1.06]"
                  sizes="(min-width:1024px) 45vw, 90vw"
                />
              </ImageReveal>

              {/* permanent scrim: dense enough that light photos never wash the type out */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso via-espresso/35 via-45% to-transparent to-75%" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-espresso/35 via-transparent via-30% to-transparent" />
              <div className="pointer-events-none absolute inset-0 opacity-0 ring-1 ring-inset ring-champagne/0 transition-all duration-700 ease-[var(--ease-royal)] group-hover:opacity-100 group-hover:ring-champagne/50" />

              <div className="relative mt-auto flex flex-col p-6 md:p-8">
                <span className="label !text-[0.64rem] !tracking-[0.24em] text-champagne drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
                  0{i + 1} · {c.line}
                </span>
                <div className="mt-3 flex items-end justify-between gap-4">
                  <h3 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[0.95] text-ivory drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-[var(--ease-royal)] group-hover:-translate-y-1">
                    {c.name}
                  </h3>
                  <span className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-champagne/60 bg-espresso/30 backdrop-blur-sm transition-all duration-700 ease-[var(--ease-royal)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:border-champagne group-hover:bg-gold group-hover:text-maroon">
                    <ArrowUpRight size={20} strokeWidth={1.3} className="text-champagne transition-colors duration-700 group-hover:text-maroon" />
                  </span>
                </div>
                <span className="rule mt-5 block scale-x-[0.2] bg-gold/70 group-hover:scale-x-100 group-hover:bg-champagne" />
                <span className="label mt-4 block !text-[0.6rem] text-ivory/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
                  Explore Collection
                </span>
              </div>
            </Link>
          ))}

          <FadeUp
            className="flex flex-col justify-between border border-gold/50 p-7 md:col-span-2 md:p-10 lg:col-span-8"
          >
            <p className="font-display text-[clamp(1.7rem,3vw,2.7rem)] leading-[1.15] text-maroon">
              Looking for something specific? <em className="text-wine">Tell us what you have in mind</em> and we
              will guide you to the right piece.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href={links.wa()} target="_blank" rel="noopener noreferrer" className="btn-gold label">
                <MessageCircle size={15} strokeWidth={1.5} /> WhatsApp Us
              </a>
              <a href="#contact" className="link-line label text-maroon">
                Send an enquiry
              </a>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
