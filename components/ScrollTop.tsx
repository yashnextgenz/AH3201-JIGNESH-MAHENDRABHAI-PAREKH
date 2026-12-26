"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { EASE } from "./motion";

export default function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="fixed bottom-[5.5rem] right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-maroon/90 text-champagne shadow-[0_8px_24px_rgba(56,13,25,0.32)] backdrop-blur-sm transition-colors duration-300 hover:-translate-y-0.5 hover:border-champagne hover:bg-gold hover:text-maroon md:bottom-[6.5rem] md:right-9 md:h-12 md:w-12"
        >
          <ArrowUp size={18} strokeWidth={1.6} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
