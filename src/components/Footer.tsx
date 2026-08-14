import { Heart, MapPin, Navigation, Phone, Truck } from "lucide-react";
import Reveal from "./Reveal";
import {
  INSTAGRAM_URL,
  MAPS_DIRECTIONS,
  MAPS_EMBED,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "../data/menu";

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-cocoa text-cream">
      <div className="dots-bg pointer-events-none absolute inset-0 opacity-[0.15]" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-honey">
            <span className="h-px w-8 bg-honey/50" />
            Contact
            <span className="h-px w-8 bg-honey/50" />
          </p>
          <h2 className="mt-3 max-w-xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Hungry? Come find the truck.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-5 lg:gap-12">
          {/* info */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6">
              <a href="#home" className="flex items-center gap-3">
                <img
                  src="/images/logo.png"
                  alt="The Food Truck logo"
                  className="h-12 w-12 rounded-full border-2 border-white/15 object-cover"
                />
                <span className="leading-tight">
                  <span className="block font-display text-lg font-bold">The Food Truck</span>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-honey">
                    Wheels of Food Secrets
                  </span>
                </span>
              </a>

              <p className="max-w-sm text-sm leading-relaxed text-cream/60">
                Serving Kota's favourite street food — burgers, momos, maggi, kulche and
                everything cheesy — from our little truck in R.K. Puram.
              </p>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/8 text-honey">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="leading-relaxed text-cream/75">
                    Kala Badal, 88 A, Samudayik Bhawan Road, near Medi Center,
                    R.K. Puram Sector A, Kota, Rajasthan 324005
                  </span>
                </li>
                <li>
                  <a
                    href={PHONE_TEL}
                    className="flex items-center gap-3 transition-colors hover:text-honey"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/8 text-honey">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span className="font-semibold text-cream/75">{PHONE_DISPLAY}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 transition-colors hover:text-honey"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/8 text-honey">
                      <InstagramIcon className="h-4 w-4" />
                    </span>
                    <span className="font-semibold text-cream/75">
                      @TheFoodTruckKota
                      <span className="ml-2 inline-block text-xs font-medium text-cream/40 transition-colors group-hover:text-honey/70">
                        Follow us
                      </span>
                    </span>
                  </a>
                </li>
              </ul>

              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <a
                  href={MAPS_DIRECTIONS}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition-all hover:-translate-y-0.5 hover:bg-brand-dark"
                >
                  <Navigation className="h-4 w-4" />
                  Get Directions
                </a>
                <a
                  href={PHONE_TEL}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-white/15 px-5 py-3 text-sm font-semibold text-cream transition-all hover:border-honey/60 hover:text-honey"
                >
                  <Truck className="h-4 w-4" />
                  Order for Pickup
                </a>
              </div>
            </div>
          </Reveal>

          {/* map */}
          <Reveal delay="120ms" className="lg:col-span-3">
            <div className="h-full overflow-hidden rounded-3xl border-4 border-white/10 shadow-2xl shadow-black/40">
              <iframe
                title="The Food Truck — R.K. Puram Sector A, Kota"
                src={MAPS_EMBED}
                className="h-80 w-full lg:h-full lg:min-h-[380px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>

        {/* bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-cream/45 sm:flex-row">
          <p>© {new Date().getFullYear()} The Food Truck, Kota. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Crafted with <Heart className="h-3.5 w-3.5 fill-brand text-brand" /> on the streets of Kota
          </p>
        </div>
      </div>
    </footer>
  );
}
