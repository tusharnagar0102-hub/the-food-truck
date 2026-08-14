import { ChefHat, Clock, Flame, Leaf, MapPin, MoonStar, ShieldCheck, Wallet } from "lucide-react";
import Reveal from "./Reveal";
import { PHONE_DISPLAY, PHONE_TEL } from "../data/menu";

const points = [
  {
    icon: Flame,
    title: "Made after you order",
    text: "Nothing sits under a lamp — every dish hits the tawa fresh.",
  },
  {
    icon: Leaf,
    title: "Pure-veg kitchen",
    text: "A fully vegetarian menu, big on paneer, tandoori and cheese.",
  },
  {
    icon: Wallet,
    title: "Easy on the pocket",
    text: "Everything on the menu lands between ₹1 and ₹200 a head.",
  },
  {
    icon: MoonStar,
    title: "Late-night friendly",
    text: "Cravings don't watch the clock. Neither do we.",
  },
  {
    icon: ShieldCheck,
    title: "Clean & hygienic",
    text: "A tidy truck, gloved hands and fresh oil, every single day.",
  },
  {
    icon: ChefHat,
    title: "Street food, perfected",
    text: "Kota's classics — from maggi to chole kulche — done right.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-cream-dark py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* story */}
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-brand">
              <span className="h-px w-8 bg-brand/40" />
              About Us
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
              A small truck with a <span className="text-brand">big heart</span> — and bigger flavours.
            </h2>
          </Reveal>

          <Reveal delay="100ms">
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink/65 sm:text-base">
              <p>
                Parked on the Samudayik Bhawan Road near Medi Center in R.K. Puram, The Food
                Truck began with one simple idea — bring Kota's favourite street cravings
                under one roof on wheels.
              </p>
              <p>
                Students on a budget, families out for an evening stroll, night owls hunting
                for tandoori maggi at midnight — everyone finds something to love here. Every
                burger is grilled to order, every kulcha is flipped on the tawa, and every
                plate of maggi is twisted with the same secret masala our regulars swear by.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={`${i * 70}ms`}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-[#eeddc3] bg-white/70 p-4 transition-all hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-lg hover:shadow-brand/10">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-ink">{p.title}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-ink/55">
                      {p.text}
                    </span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* truck specs card */}
        <Reveal delay="150ms">
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-[2rem] border-2 border-dashed border-brand/25" />
            <div className="relative rounded-[1.75rem] bg-white p-8 shadow-2xl shadow-brand/10">
              <div className="flex flex-col items-center text-center">
                <img
                  src="/images/logo.png"
                  alt="The Food Truck logo"
                  className="h-32 w-32 rounded-full object-cover ring-4 ring-honey/50"
                />
                <h3 className="mt-5 font-display text-2xl font-extrabold text-ink">
                  The Food Truck
                </h3>
                <p className="font-hand text-xl text-brand">थे फूड ट्रक</p>
              </div>

              <div className="mt-7 space-y-3.5 border-t border-dashed border-[#eeddc3] pt-6">
                {[
                  {
                    icon: MapPin,
                    label: "Find us at",
                    value: "R.K. Puram Sector A, Kota",
                  },
                  { icon: Clock, label: "Open", value: "Daily, till late night" },
                  { icon: Wallet, label: "Cost for two", value: "₹1 – ₹200 per person" },
                  { icon: Flame, label: "Known for", value: "Tandoori maggi & cheese-loaded fries" },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-honey-soft text-[#9a6b0f]">
                      <row.icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink/45">
                        {row.label}
                      </span>
                      <span className="block text-sm font-bold text-ink">{row.value}</span>
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={PHONE_TEL}
                className="mt-7 flex items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-sm font-semibold text-cream transition-all hover:bg-brand active:scale-[0.98]"
              >
                Call the truck — {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
