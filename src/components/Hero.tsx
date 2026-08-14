import { ArrowRight, Leaf, MoonStar, Phone, Star, UtensilsCrossed, Flame, CupSoda, Wallet } from "lucide-react";
import Reveal from "./Reveal";
import { PHONE_TEL, TOTAL_ITEMS, categories } from "../data/menu";

const stats = [
  { icon: Star, value: "4.4", label: "Google Rating" },
  { icon: UtensilsCrossed, value: `${TOTAL_ITEMS}+`, label: "Dishes to Devour" },
  { icon: Flame, value: `${categories.length}`, label: "Menu Categories" },
  { icon: Leaf, value: "100%", label: "Pure Veg Kitchen" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-[68px] sm:pt-[72px]">
      {/* dotted texture + warm blob */}
      <div className="dots-bg pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
      <div className="pointer-events-none absolute -right-32 top-24 h-96 w-96 rounded-full bg-honey/25 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-brand/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-16">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <Reveal>
            <div className="mb-5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 lg:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f0dcc4] bg-white px-3 py-1.5 text-[11px] font-semibold text-ink shadow-sm sm:px-3.5 sm:text-xs">
                <Star className="h-3.5 w-3.5 fill-honey text-honey" />
                4.4 Highly Rated
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f0dcc4] bg-white px-3 py-1.5 text-[11px] font-semibold text-ink shadow-sm sm:px-3.5 sm:text-xs">
                <Wallet className="h-3.5 w-3.5 text-brand" />
                ₹1–200 per person
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f0dcc4] bg-white px-3 py-1.5 text-[11px] font-semibold text-ink shadow-sm sm:px-3.5 sm:text-xs">
                <MoonStar className="h-3.5 w-3.5 text-brand" />
                Late Night Friendly
              </span>
            </div>
          </Reveal>

          <Reveal delay="80ms">
            <p className="font-hand text-2xl text-brand sm:text-3xl">Kota's favourite food truck</p>
            <h1 className="mt-1 font-display text-[2.65rem] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-6xl sm:leading-[1.05] xl:text-7xl">
              The Food
              <br />
              Truck
              <span className="relative mt-2 inline-block text-brand sm:mt-3">
                Wheels of
                <svg
                  className="absolute -bottom-1.5 left-0 w-full sm:-bottom-2"
                  viewBox="0 0 300 14"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M4 10C60 3 150 2 296 8"
                    stroke="#f5a623"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="block">Food Secrets</span>
            </h1>
          </Reveal>

          <Reveal delay="160ms">
            <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-ink/65 sm:text-lg lg:mx-0">
              Kota's favorite spot for late-night cravings and street food delights —
              grilled, fried and cheesed to perfection, served straight from our truck.
            </p>
          </Reveal>

          <Reveal delay="240ms">
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5 lg:justify-start">
              <a
                href="#menu"
                className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand/30 transition-all hover:-translate-y-0.5 hover:bg-brand-dark active:translate-y-0"
              >
                Order Now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink/10 bg-white px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:border-brand/40 hover:text-brand"
              >
                <Phone className="h-4 w-4" />
                Call Us
              </a>
            </div>
          </Reveal>

          <Reveal delay="320ms">
            <dl className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-[#f0dcc4] pt-7 sm:grid-cols-4 sm:gap-3 sm:pt-8 lg:mt-12">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col items-center gap-1.5 sm:items-start">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-honey-soft text-honey">
                    <s.icon className="h-4.5 w-4.5" />
                  </span>
                  <dd className="font-display text-[1.35rem] font-bold leading-none text-ink sm:text-2xl">
                    {s.value}
                  </dd>
                  <dt className="text-center text-[10.5px] font-medium uppercase tracking-wide text-ink/50 sm:text-left sm:text-[11px]">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Logo badge */}
        <Reveal delay="150ms" className="relative mx-auto w-fit">
          <div className="relative">
            {/* rotating ring text */}
            <svg
              viewBox="0 0 200 200"
              className="animate-spin-slower absolute -inset-5 sm:-inset-7 lg:-inset-9"
              aria-hidden
            >
              <defs>
                <path
                  id="heroRing"
                  d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0"
                  fill="none"
                />
              </defs>
              <text className="fill-brand font-display text-[12.5px] font-bold uppercase" letterSpacing="3.5">
                <textPath href="#heroRing" textLength="527" lengthAdjust="spacingAndGlyphs">
                  Wheels of Food Secrets • The Food Truck • Kota •
                </textPath>
              </text>
            </svg>

            {/* logo disc */}
            <div className="relative h-56 w-56 rounded-full bg-white shadow-2xl shadow-brand/15 ring-8 ring-white sm:h-72 sm:w-72 lg:h-80 lg:w-80">
              <img
                src="/images/logo.png"
                alt="The Food Truck — logo"
                className="h-full w-full rounded-full object-cover"
              />
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream shadow-lg sm:px-4 sm:text-[11px]">
                R.K. Puram · Kota
              </span>
            </div>

            {/* floating dish chips */}
            <div className="animate-float absolute -left-8 top-8 hidden items-center gap-2 rounded-2xl border border-[#f0dcc4] bg-white/95 px-4 py-2.5 shadow-lg shadow-brand/10 backdrop-blur sm:flex">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-soft text-brand">
                <Flame className="h-4 w-4" />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-xs font-semibold text-ink">Tandoori Maggi</span>
                <span className="block text-[11px] font-bold text-brand">₹100</span>
              </span>
            </div>
            <div
              className="animate-float absolute -right-10 bottom-10 hidden items-center gap-2 rounded-2xl border border-[#f0dcc4] bg-white/95 px-4 py-2.5 shadow-lg shadow-brand/10 backdrop-blur sm:flex"
              style={{ animationDelay: "2.2s" }}
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-honey-soft text-honey">
                <CupSoda className="h-4 w-4" />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-xs font-semibold text-ink">Cold Coffee</span>
                <span className="block text-[11px] font-bold text-brand">₹60</span>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
