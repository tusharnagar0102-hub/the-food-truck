import { Truck } from "lucide-react";
import { categories } from "../data/menu";

export default function Marquee() {
  const items = categories.map((c) => c.name);
  const row = [...items, ...items];

  return (
    <div className="relative z-10 overflow-hidden border-y-4 border-ink/90 bg-brand py-3.5">
      <div className="animate-marquee flex w-max items-center gap-8 pr-8">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8" aria-hidden={half === 1}>
            {row.map((name, i) => (
              <span
                key={`${half}-${i}`}
                className="flex items-center gap-8 whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.22em] text-cream"
              >
                {name}
                <Truck className="h-4 w-4 text-honey" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
