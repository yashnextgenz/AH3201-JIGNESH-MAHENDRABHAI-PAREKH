import { ArrowRight } from "lucide-react";
import Ornament from "./Ornament";
import Photo from "./Photo";
import { FadeUp, ImageReveal, Lines, Parallax } from "./motion";

export default function Intro() {
  return (
    <section id="intro" className="relative bg-ivory py-16 md:py-36">
      <div className="mx-auto grid max-w-[1500px] items-center gap-10 px-5 md:gap-16 md:px-10 lg:grid-cols-12 lg:gap-8">
        <div className="relative lg:col-span-5">
          <Parallax amount={26}>
            <div className="relative mx-auto w-[86%] max-w-[520px] lg:mx-0 lg:ml-6">
              <div className="absolute -bottom-3 -right-3 h-full w-full border border-gold/60 sm:-bottom-5 sm:-right-5" aria-hidden />
              <ImageReveal>
                <Photo
                  src="/images/set-03.webp"
                  alt="Gold pendant set with leaf-shaped pendant and drop earrings"
                  className="aspect-[4/5]"
                  zoom={1.12}
                  sizes="(min-width:1024px) 34vw, 80vw"
                />
              </ImageReveal>
            </div>
          </Parallax>
          <FadeUp delay={0.3} className="absolute -bottom-10 right-0 hidden w-[44%] max-w-[230px] lg:block">
            <div className="border-[6px] border-ivory">
              <Photo
                src="/images/stud-01.webp"
                alt="Pair of 22K gold and diamond stud earrings"
                tone="light"
                className="aspect-square"
                zoom={1}
                sizes="220px"
              />
            </div>
          </FadeUp>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <FadeUp>
            <div className="flex items-center gap-4 text-gold-deep">
              <span className="label">Our Story</span>
              <Ornament />
            </div>
          </FadeUp>
          <Lines className="mt-7 font-display text-[clamp(2.7rem,6vw,5.4rem)] font-medium leading-[0.98] text-maroon">
            <>More Than Jewellery.</>
            <>
              A Legacy of <em className="font-normal italic text-wine">Elegance.</em>
            </>
          </Lines>
          <FadeUp delay={0.15} className="mt-9 max-w-md">
            <p className="text-[0.98rem] leading-[1.95] text-espresso/75">
              Every piece tells a story of beauty, artistry and timeless expression. Discover jewellery that
              celebrates life&rsquo;s most cherished moments.
            </p>
            <p className="mt-5 text-[0.98rem] leading-[1.95] text-espresso/75">
              From our address on Palace Road in Rajkot, we present gold jewellery for every occasion, from
              statement sets to everyday pieces.
            </p>
            <a href="#collections" className="link-line label mt-10 text-maroon">
              View the collections <ArrowRight size={14} strokeWidth={1.5} />
            </a>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
