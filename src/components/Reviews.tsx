import { Quote, Star, StarHalf } from "lucide-react";
import Reveal from "./Reveal";

const reviews = [
  {
    quote: "Yummiest fries ever with lots of cheese.",
    name: "Afak Alam",
    initial: "A",
    featured: false,
  },
  {
    quote:
      "Tried this late night on Kota trip. The tandoori maggi and chole kulcha were top class!",
    name: "Siddharth Jain",
    initial: "S",
    featured: true,
  },
  {
    quote: "Awesome taste... I must say!",
    name: "Dr. Aamir Pathan",
    initial: "A",
    featured: false,
  },
];

function Stars({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-0.5">
      {[0, 1, 2, 3].map((i) => (
        <Star key={i} className={`h-4 w-4 fill-honey text-honey`} />
      ))}
      <StarHalf className="h-4 w-4 fill-honey text-honey" />
      <span className={`ml-1.5 text-xs font-bold ${light ? "text-white/80" : "text-ink/60"}`}>
        4.4
      </span>
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-white py-20 lg:py-24">
      <div className="dots-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-brand">
            <span className="h-px w-8 bg-brand/40" />
            Reviews
            <span className="h-px w-8 bg-brand/40" />
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Kota loves our truck.
          </h2>
          <p className="mt-4 text-base text-ink/60">
            Real words from real foodies who found us on the streets of R.K. Puram.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((review, i) => (
            <Reveal key={review.name} delay={`${i * 120}ms`}>
              <figure
                className={`group relative flex h-full flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                  review.featured
                    ? "bg-brand text-white shadow-xl shadow-brand/30 hover:shadow-2xl hover:shadow-brand/40"
                    : "border border-[#f0dcc4] bg-cream shadow-sm hover:border-brand/25 hover:shadow-xl hover:shadow-brand/10"
                }`}
              >
                <Quote
                  className={`absolute right-6 top-6 h-8 w-8 transition-transform duration-300 group-hover:scale-110 ${
                    review.featured ? "text-white/25" : "text-brand/15"
                  }`}
                  fill="currentColor"
                  strokeWidth={0}
                />
                <Stars light={review.featured} />
                <blockquote
                  className={`mt-4 flex-1 font-hand text-[1.55rem] leading-snug ${
                    review.featured ? "text-white" : "text-ink/85"
                  }`}
                >
                  “{review.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-full font-display text-base font-bold ${
                      review.featured
                        ? "bg-white/15 text-white ring-1 ring-white/30"
                        : "bg-brand-soft text-brand"
                    }`}
                  >
                    {review.initial}
                  </span>
                  <span>
                    <span
                      className={`block text-sm font-bold ${
                        review.featured ? "text-white" : "text-ink"
                      }`}
                    >
                      {review.name}
                    </span>
                    <span
                      className={`block text-[11px] font-medium uppercase tracking-wide ${
                        review.featured ? "text-white/70" : "text-ink/45"
                      }`}
                    >
                      Google Review
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
