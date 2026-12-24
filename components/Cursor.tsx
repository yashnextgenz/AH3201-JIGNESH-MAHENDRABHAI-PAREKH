"use client";

import { useEffect, useRef } from "react";

/**
 * Deliberately quiet: the normal system cursor stays. Only over feature imagery
 * ([data-cursor="Label"]) a small ivory seal with a word follows the pointer with a soft lag.
 */
export default function Cursor() {
  const seal = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0,
      y = 0,
      sx = 0,
      sy = 0,
      raf = 0,
      on = false;

    const tick = () => {
      sx += (x - sx) * (reduce ? 1 : 0.18);
      sy += (y - sy) * (reduce ? 1 : 0.18);
      if (seal.current) seal.current.style.transform = `translate3d(${sx}px,${sy}px,0)`;
      raf = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      const next = !!target;
      if (next && !on) {
        sx = x;
        sy = y;
      }
      if (next !== on) {
        on = next;
        seal.current?.setAttribute("data-on", next ? "1" : "0");
      }
      if (target && word.current) word.current.textContent = target.dataset.cursor || "View";
    };
    const leave = () => seal.current?.setAttribute("data-on", "0");

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed left-0 top-0 z-[100] hidden [@media(hover:hover)_and_(pointer:fine)]:block" aria-hidden>
      <div ref={seal} data-on="0" className="group/seal will-change-transform">
        <div className="-ml-11 -mt-11 flex h-[88px] w-[88px] scale-50 items-center justify-center rounded-full bg-ivory text-maroon opacity-0 shadow-[0_6px_24px_rgba(33,23,22,0.25)] transition-[transform,opacity] duration-500 ease-[var(--ease-royal)] group-data-[on='1']/seal:scale-100 group-data-[on='1']/seal:opacity-100">
          <span ref={word} className="label !text-[0.66rem] !tracking-[0.22em]" />
        </div>
      </div>
    </div>
  );
}
