import Link from "next/link";
import Logo from "./Logo";
import { BRAND, CONTACT, FOOTER_COLLECTIONS, NAV, links } from "@/lib/site";

const col = "label !text-[0.65rem] text-gold md:!text-[0.68rem]";
const item = "block py-1 text-sm text-ivory/75 transition-colors duration-500 hover:text-champagne md:py-1.5 md:text-[0.95rem]";

export default function Footer({ home = true }: { home?: boolean }) {
  return (
    <footer className="relative bg-maroon text-ivory">
      <div className="jali pointer-events-none absolute inset-0 opacity-[0.04]" aria-hidden />
      <div className="relative mx-auto max-w-[1500px] px-5 pt-8 md:px-10 md:pt-28">
        <div className="border-t border-gold/40 pt-6 md:pt-14">
          <div className="grid gap-5 md:grid-cols-2 md:gap-14 lg:grid-cols-[1.5fr_1fr_1.2fr_1.4fr]">
            <div>
              <Logo tone="light" className="[&_svg]:h-11 md:[&_svg]:h-13 [&_span_span:first-child]:text-[1.25rem] md:[&_span_span:first-child]:text-[1.55rem]" />
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-ivory/75 md:mt-7 md:text-[0.95rem] md:leading-[1.9] md:text-ivory/80">
                Timeless gold jewellery from Rajkot, where traditional artistry meets contemporary elegance.
              </p>
            </div>
            <nav aria-label="Footer" className="hidden md:block">
              <h4 className={col}>Explore</h4>
              <ul className="mt-5">
                {NAV.map((n) => (
                  <li key={n.id}>
                    <Link href={home ? n.href : `/${n.href}`} className={item}>{n.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Collections" className="hidden md:block">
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
              {/* Compact mobile contact */}
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ivory/80 md:hidden">
                <a href={links.tel} className="hover:text-champagne">{CONTACT.phoneDisplay}</a>
                <span className="text-gold/50">·</span>
                <a href={links.wa()} target="_blank" rel="noopener noreferrer" className="text-champagne">WhatsApp →</a>
                <span className="text-gold/50">·</span>
                <a href={links.directions} target="_blank" rel="noopener noreferrer" className="hover:text-champagne">Palace Road, Rajkot</a>
              </div>
              {/* Full desktop contact */}
              <div className="mt-5 hidden space-y-3 text-[0.95rem] text-ivory/75 md:block">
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

          <div className="mt-6 flex flex-col gap-1.5 border-t border-gold/20 py-4 pb-16 text-[11px] text-ivory/75 md:mt-16 md:flex-row md:items-center md:justify-between md:gap-3 md:py-8 md:pb-8 md:pr-20 md:text-xs md:text-ivory/80">
            <p>© 2026 {BRAND.legal}. All rights reserved.</p>
            <p className="label hidden !text-[0.65rem] !tracking-[0.35em] text-gold md:block">Elegance, Crafted to Last</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
