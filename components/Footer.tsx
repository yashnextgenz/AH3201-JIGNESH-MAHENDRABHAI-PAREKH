import Link from "next/link";
import Logo from "./Logo";
import { BRAND, CONTACT, FOOTER_COLLECTIONS, NAV, links } from "@/lib/site";

const col = "label !text-[0.68rem] text-gold";
const item = "block py-1.5 text-[0.95rem] text-ivory/75 transition-colors duration-500 hover:text-champagne";

export default function Footer({ home = true }: { home?: boolean }) {
  return (
    <footer className="relative bg-maroon text-ivory">
      <div className="jali pointer-events-none absolute inset-0 opacity-[0.04]" aria-hidden />
      <div className="relative mx-auto max-w-[1500px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="border-t border-gold/40 pt-14">
          <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1.4fr]">
            <div>
              <Logo tone="light" />
              <p className="mt-7 max-w-xs text-[0.95rem] leading-[1.9] text-ivory/80">
                Timeless gold jewellery from Rajkot, where traditional artistry meets contemporary elegance.
              </p>
            </div>
            <nav aria-label="Footer">
              <h4 className={col}>Explore</h4>
              <ul className="mt-5">
                {NAV.map((n) => (
                  <li key={n.id}>
                    <Link href={home ? n.href : `/${n.href}`} className={item}>{n.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Collections">
              <h4 className={col}>Collections</h4>
              <ul className="mt-5">
                {FOOTER_COLLECTIONS.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className={item}>{c.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <address className="not-italic">
              <h4 className={col}>Visit &amp; Contact</h4>
              <div className="mt-5 space-y-3 text-[0.95rem] text-ivory/75">
                <a href={links.directions} target="_blank" rel="noopener noreferrer" className="block leading-relaxed transition-colors duration-500 hover:text-champagne">
                  {CONTACT.addressLines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </a>
                <a href={links.tel} className="block transition-colors duration-500 hover:text-champagne">{CONTACT.phoneDisplay}</a>
                <a href={links.mail} className="block break-words transition-colors duration-500 hover:text-champagne">{CONTACT.email}</a>
                <a href={links.wa()} target="_blank" rel="noopener noreferrer" className="block text-champagne transition-colors duration-500 hover:text-ivory">WhatsApp enquiry →</a>
              </div>
            </address>
          </div>

          <div className="mt-16 flex flex-col gap-3 border-t border-gold/20 py-8 pb-24 text-xs text-ivory/80 md:pb-8 md:pr-20 md:flex-row md:items-center md:justify-between">
            <p>© 2026 {BRAND.legal}. All rights reserved.</p>
            <p className="label !text-[0.65rem] !tracking-[0.35em] text-gold">Elegance, Crafted to Last</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
