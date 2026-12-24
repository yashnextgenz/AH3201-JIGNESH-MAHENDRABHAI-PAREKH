"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import Ornament from "./Ornament";
import Photo from "./Photo";
import { FadeUp, ImageReveal, Lines, Tilt } from "./motion";
import { PIECES, links, type Piece } from "@/lib/site";

function PieceCard({ p, i, onOpen }: { p: Piece; i: number; onOpen: (p: Piece) => void }) {
  return (
    <FadeUp delay={(i % 3) * 0.1}>
      <button
        type="button"
        onClick={() => onOpen(p)}
        data-cursor="View"
        className="group block w-full text-left"
        aria-label={`Explore details of ${p.name}`}
      >
        <Tilt max={5}>
          <ImageReveal className={p.shape === "arch" ? "rounded-t-[999px]" : ""}>
            <Photo
              src={p.src}
              alt={`${p.name}, ${p.category.toLowerCase()}`}
              tone={p.tone}
              zoom={p.zoom}
              className={`${p.ratio} ${p.shape === "arch" ? "rounded-t-[999px]" : ""} ring-1 ring-gold/40`}
              imgClassName="transition-transform duration-[1600ms] ease-[var(--ease-royal)] group-hover:!scale-[1.06]"
              sizes="(min-width:1024px) 30vw, 90vw"
            />
          </ImageReveal>
        </Tilt>
        <div className="mt-6 flex items-start justify-between gap-4">
          <div>
            <span className="label !text-[0.66rem] text-gold-deep">{p.category}</span>
            <h3 className="mt-2 font-display text-[1.9rem] font-medium leading-[1.05] text-maroon">{p.name}</h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-espresso/85">{p.description}</p>
          </div>
          <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/60 text-maroon transition-all duration-500 group-hover:rotate-90 group-hover:bg-gold">
            <Plus size={16} strokeWidth={1.3} />
          </span>
        </div>
      </button>
    </FadeUp>
  );
}

export default function Signature() {
  const [open, setOpen] = useState<Piece | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="signature" className="relative bg-ivory py-16 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <FadeUp>
            <div className="flex items-center justify-center gap-4 text-gold-deep">
              <span className="label">Signature Pieces</span>
            </div>
            <Ornament className="mx-auto mt-4" />
          </FadeUp>
          <Lines className="mt-6 font-display text-[clamp(2.7rem,6vw,5.2rem)] font-medium leading-[0.98] text-maroon">
            <>Pieces We <em className="font-normal italic text-wine">Treasure</em></>
          </Lines>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-24 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-16">
          {PIECES.map((p, i) => (
            <PieceCard key={p.name} p={p} i={i} onOpen={setOpen} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-maroon/95 p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={open.name}
          >
            <motion.div
              className="relative grid max-h-full w-full max-w-5xl overflow-y-auto bg-ivory md:grid-cols-2"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 0.8, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <Photo
                src={open.src}
                alt={open.name}
                tone={open.tone}
                zoom={open.zoom}
                className="aspect-square md:aspect-auto md:min-h-[34rem]"
                sizes="(min-width:768px) 45vw, 100vw"
              />
              <div className="flex flex-col justify-center p-6 sm:p-8 md:p-12">
                <span className="label text-gold-deep">{open.category}</span>
                <h3 className="mt-3 font-display text-3xl font-medium leading-none text-maroon sm:mt-4 sm:text-4xl md:text-5xl">
                  {open.name}
                </h3>
                <Ornament className="mt-6" />
                <p className="mt-6 leading-[1.9] text-espresso/75">{open.description}</p>
                <p className="mt-4 text-sm leading-relaxed text-espresso/85">
                  Details, availability and customisation are shared on enquiry.
                </p>
                <a
                  href={links.wa(`Hello, I would like to enquire about the "${open.name}" (${open.category}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold label mt-9 self-start"
                >
                  <MessageCircle size={15} strokeWidth={1.5} /> Enquire on WhatsApp
                </a>
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close"
                className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center bg-maroon/80 text-champagne transition-colors hover:bg-maroon"
              >
                <X size={18} strokeWidth={1.4} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
