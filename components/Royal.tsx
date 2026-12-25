import Ornament from "./Ornament";
import Photo from "./Photo";
import { FadeUp, ImageReveal, Lines, Parallax, Tilt } from "./motion";

export default function Royal() {
  return (
    <section className="relative overflow-hidden bg-maroon py-16 text-ivory md:py-40">
      <div className="jali pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden />
      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <FadeUp>
            <span className="label text-champagne">The Royal Experience</span>
            <Ornament className="mx-auto mt-4" color="#D6BD8B" />
          </FadeUp>
          <Lines className="mt-7 font-display text-[clamp(3rem,8vw,7.4rem)] font-medium leading-[0.95]">
            <>Designed to Be</>
            <>
              <em className="font-normal italic text-champagne">Remembered.</em>
            </>
          </Lines>
        </div>

        {/* overlapping frames with depth */}
        <div className="relative mx-auto mt-12 h-[380px] max-w-5xl pb-4 sm:h-[520px] md:mt-24 md:h-[720px] md:pb-0">
          {/* left */}
          <Parallax amount={34} className="absolute bottom-0 left-0 w-[34%] md:w-[30%]">
            <Tilt max={9}>
              <div className="relative">
                <div className="absolute -left-3 -top-3 h-full w-full border border-gold/60 md:-left-5 md:-top-5" aria-hidden />
                <ImageReveal from="left">
                  <Photo src="/images/pendant-08.webp" alt="Gold pendant in a copper hexagon frame" className="aspect-[3/4]" zoom={1.2} sizes="30vw" />
                </ImageReveal>
              </div>
            </Tilt>
          </Parallax>

          {/* centre */}
          <Parallax amount={-18} className="absolute left-1/2 top-0 w-[44%] -translate-x-1/2 md:w-[40%]">
            <Tilt max={6}>
              <div className="relative">
                <div className="absolute -inset-3 rounded-t-[999px] border border-gold/70 md:-inset-5" aria-hidden />
                <ImageReveal delay={0.15}>
                  <Photo
                    src="/images/set-13.webp"
                    alt="Gold triangle pendant set with drop earrings"
                    className="aspect-[3/4.4] rounded-t-[999px]"
                    zoom={1.15}
                    sizes="45vw"
                  />
                </ImageReveal>
              </div>
            </Tilt>
          </Parallax>

          {/* right */}
          <Parallax amount={52} className="absolute right-0 top-[14%] w-[32%] md:w-[28%]">
            <Tilt max={9}>
              <div className="relative">
                <div className="absolute -bottom-3 -right-3 h-full w-full border border-gold/60 md:-bottom-5 md:-right-5" aria-hidden />
                <ImageReveal from="top" delay={0.3}>
                  <Photo src="/images/set-14.webp" alt="Gold circular pendant set" className="aspect-[3/4]" zoom={1.2} sizes="30vw" />
                </ImageReveal>
              </div>
            </Tilt>
          </Parallax>
        </div>

        <FadeUp className="mx-auto mt-14 max-w-lg text-center md:mt-32">
          <p className="font-display text-2xl italic leading-relaxed text-champagne md:text-[1.9rem]">
            Jewellery that arrives as an occasion, and stays as a memory.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
