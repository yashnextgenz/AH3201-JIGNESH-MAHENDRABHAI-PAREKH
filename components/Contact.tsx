"use client";

import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import Ornament from "./Ornament";
import { FadeUp, Lines } from "./motion";
import { BRAND, CONTACT, links } from "@/lib/site";

const field =
  "peer w-full border-0 border-b border-ivory/40 bg-transparent px-0 pb-3 pt-6 text-[1rem] text-ivory placeholder-transparent outline-none transition-colors focus:border-champagne";
const lab =
  "label pointer-events-none absolute left-0 top-6 origin-left !text-[0.68rem] text-champagne transition-all duration-500 peer-focus:-translate-y-6 peer-focus:scale-90 peer-[:not(:placeholder-shown)]:-translate-y-6 peer-[:not(:placeholder-shown)]:scale-90";

export default function Contact() {
  const [note, setNote] = useState("");

  const compose = (form: HTMLFormElement) => {
    const d = new FormData(form);
    return [
      `Hello ${BRAND.name}, I would like to make an enquiry.`,
      "",
      `Name: ${d.get("name")}`,
      `Phone: ${d.get("phone")}`,
      d.get("email") ? `Email: ${d.get("email")}` : "",
      "",
      `${d.get("message")}`,
    ]
      .filter((l, i, a) => l !== "" || a[i - 1] !== "")
      .join("\n");
  };

  return (
    <section id="contact" className="relative bg-cream py-16 md:py-36">
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 md:gap-16 md:px-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <FadeUp>
            <div className="flex items-center gap-4 text-gold-deep">
              <span className="label">Contact &amp; Enquiry</span>
              <Ornament />
            </div>
          </FadeUp>
          <Lines className="mt-7 font-display text-[clamp(2.9rem,6.4vw,5.8rem)] font-medium leading-[0.97] text-maroon">
            <>Begin Your</>
            <>
              <em className="font-normal italic text-wine">Jewellery</em> Journey.
            </>
          </Lines>

          <FadeUp delay={0.1} className="mt-12 divide-y divide-gold/30 border-y border-gold/30">
            <a href={links.tel} className="group grid grid-cols-[1.75rem_1fr_auto] items-center gap-3 py-5 sm:grid-cols-[2.5rem_1fr_auto] sm:gap-4 sm:py-6">
              <Phone size={18} strokeWidth={1.3} className="text-gold-deep" />
              <span>
                <span className="label !text-[0.65rem] text-gold-deep">Phone</span>
                <span className="mt-1 block font-display text-[1.45rem] text-maroon sm:text-[1.7rem] md:text-3xl">{CONTACT.phoneDisplay}</span>
              </span>
              <ArrowUpRight size={20} strokeWidth={1.2} className="text-maroon transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
            <a href={links.mail} className="group grid grid-cols-[1.75rem_1fr_auto] items-center gap-3 py-5 sm:grid-cols-[2.5rem_1fr_auto] sm:gap-4 sm:py-6">
              <Mail size={18} strokeWidth={1.3} className="text-gold-deep" />
              <span className="min-w-0">
                <span className="label !text-[0.65rem] text-gold-deep">Email</span>
                <span className="mt-1 block break-words font-display text-[1.15rem] text-maroon sm:text-2xl md:text-[1.7rem]">{CONTACT.email}</span>
              </span>
              <ArrowUpRight size={20} strokeWidth={1.2} className="text-maroon transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
            <a href={links.directions} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[1.75rem_1fr_auto] items-center gap-3 py-5 sm:grid-cols-[2.5rem_1fr_auto] sm:gap-4 sm:py-6">
              <MapPin size={18} strokeWidth={1.3} className="text-gold-deep" />
              <span>
                <span className="label !text-[0.65rem] text-gold-deep">Visit</span>
                <span className="mt-1 block font-display text-[1.45rem] leading-tight text-maroon md:text-[1.7rem]">
                  {CONTACT.addressLines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </span>
              </span>
              <ArrowUpRight size={20} strokeWidth={1.2} className="text-maroon transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </FadeUp>

          <FadeUp delay={0.15} className="mt-10 grid gap-3 sm:grid-cols-2">
            <a href={links.tel} className="btn-gold label justify-center"><Phone size={15} strokeWidth={1.5} /> Call Now</a>
            <a href={links.wa()} target="_blank" rel="noopener noreferrer" className="btn-gold label justify-center"><MessageCircle size={15} strokeWidth={1.5} /> WhatsApp</a>
            <a href={links.mail} className="label inline-flex min-h-[3.25rem] items-center justify-center gap-3 border border-maroon/40 text-maroon transition-colors duration-500 hover:bg-maroon hover:text-ivory"><Mail size={15} strokeWidth={1.5} /> Email Us</a>
            <a href={links.directions} target="_blank" rel="noopener noreferrer" className="label inline-flex min-h-[3.25rem] items-center justify-center gap-3 border border-maroon/40 text-maroon transition-colors duration-500 hover:bg-maroon hover:text-ivory"><MapPin size={15} strokeWidth={1.5} /> Get Directions</a>
          </FadeUp>
        </div>

        <FadeUp delay={0.1} className="lg:col-span-6">
          <form
            className="relative bg-maroon p-6 text-ivory sm:p-10 md:p-14"
            onSubmit={(e) => {
              e.preventDefault();
              const text = compose(e.currentTarget);
              window.open(links.wa(text), "_blank", "noopener,noreferrer");
              setNote("Opening WhatsApp with your enquiry ready to send.");
            }}
          >
            <div className="pointer-events-none absolute inset-2.5 border border-gold/25 sm:inset-3" aria-hidden />
            <h3 className="relative font-display text-3xl text-champagne md:text-4xl">Send an enquiry</h3>
            <p className="relative mt-3 text-sm leading-relaxed text-ivory/80">
              Tell us a little about what you are looking for. We will reply personally.
            </p>

            <div className="relative mt-6 space-y-5">
              <div className="relative">
                <input id="name" name="name" required placeholder="Name" autoComplete="name" className={field} />
                <label htmlFor="name" className={lab}>Name *</label>
              </div>
              <div className="relative">
                <input id="phone" name="phone" type="tel" required placeholder="Phone" autoComplete="tel" pattern="[0-9+\-\s()]{7,}" className={field} />
                <label htmlFor="phone" className={lab}>Phone *</label>
              </div>
              <div className="relative">
                <input id="email" name="email" type="email" placeholder="Email" autoComplete="email" className={field} />
                <label htmlFor="email" className={lab}>Email</label>
              </div>
              <div className="relative">
                <textarea id="message" name="message" required rows={3} placeholder="Message" className={`${field} resize-none`} />
                <label htmlFor="message" className={lab}>Your message *</label>
              </div>
            </div>

            <div className="relative mt-9 flex flex-col gap-4 sm:flex-row">
              <button type="submit" className="btn-gold label justify-center">
                <MessageCircle size={15} strokeWidth={1.5} /> Send via WhatsApp
              </button>
              <button
                type="button"
                className="label inline-flex min-h-[3.25rem] items-center justify-center border border-gold/50 px-7 text-champagne transition-colors duration-500 hover:bg-gold hover:text-maroon"
                onClick={(e) => {
                  const form = e.currentTarget.form!;
                  if (!form.reportValidity()) return;
                  const body = compose(form);
                  window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Enquiry – ${BRAND.name}`)}&body=${encodeURIComponent(body)}`;
                  setNote("Opening your email app with the enquiry ready to send.");
                }}
              >
                Send by Email
              </button>
            </div>
            <p className="relative mt-5 min-h-5 text-sm text-champagne" role="status">{note}</p>
          </form>
        </FadeUp>
      </div>
    </section>
  );
}
