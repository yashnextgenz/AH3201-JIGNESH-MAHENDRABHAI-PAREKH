import Ornament from "./Ornament";
import Photo from "./Photo";
import { FadeUp, ImageReveal, Lines, Parallax } from "./motion";

export default function Story() {
  return (
    <section className="relative bg-ivory py-16 md:py-40">
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 md:gap-16 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <FadeUp>
            <div className="flex items-center gap-4 text-gold-deep">
              <span className="label">Brand Story</span>
              <Ornament />
            </div>
          </FadeUp>
          <Lines className="mt-7 font-display text-[clamp(2.9rem,6.4vw,6rem)] font-medium leading-[0.97] text-maroon">
            <>Tradition in</>
            <>Every Detail.</>
            <>
              Elegance in <em className="font-normal italic text-wine">Every</em>
            </>
            <>
              <em className="font-normal italic text-wine">Creation.</em>
            </>
          </Lines>

          <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-14">
            <FadeUp>
              <p className="leading-[1.95] text-espresso/75">
                Our designs draw on the forms India has always loved: lattice screens, peacock plumes, blossoms
                and teardrops. We shape them into pieces that feel at home in a celebration and in an ordinary
                day.
              </p>
            </FadeUp>
            <FadeUp delay={0.12}>
              <p className="leading-[1.95] text-espresso/75">
                Browse the collections, take your time, and reach out whenever you are ready. We are glad to talk
                you through any design on WhatsApp, by phone, or in person at Palace Road, Rajkot.
              </p>
            </FadeUp>
          </div>

          <FadeUp delay={0.1} className="mt-14 grid grid-cols-3 border-y border-gold/40">
            {["Tradition", "Detail", "Elegance"].map((w, i) => (
              <div key={w} className={`py-6 text-center ${i ? "border-l border-gold/40" : ""}`}>
                <span className="font-display text-xl italic text-wine md:text-3xl">{w}</span>
              </div>
            ))}
          </FadeUp>
        </div>

        <div className="relative lg:col-span-5">
          <div className="mx-auto grid max-w-md grid-cols-6 gap-4 lg:max-w-none">
            <Parallax amount={20} className="col-span-4">
              <ImageReveal>
                <Photo src="/images/bangle-10.webp" alt="Gold bangle with floral crown" tone="white" className="aspect-[4/5] ring-1 ring-gold/40" sizes="(min-width:1024px) 25vw, 60vw" zoom={1.35} />
              </ImageReveal>
            </Parallax>
            <Parallax amount={-26} className="col-span-2 mt-12 sm:mt-24">
              <ImageReveal delay={0.2}>
                <Photo src="/images/ringm-02.webp" alt="Gold gents rings with stone-set tops" tone="white" className="aspect-[3/5] ring-1 ring-gold/40" sizes="15vw" zoom={1.1} />
              </ImageReveal>
            </Parallax>
            <Parallax amount={14} className="col-span-3 -mt-2">
              <ImageReveal delay={0.1}>
                <Photo src="/images/nath-05-hd.webp" alt="Traditional gold nose ring with coloured stones" className="aspect-square ring-1 ring-gold/40" sizes="20vw" />
              </ImageReveal>
            </Parallax>
          </div>
        </div>
      </div>
    </section>
  );
}
