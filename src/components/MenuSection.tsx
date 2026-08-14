import { useEffect, useMemo, useState } from "react";
import { Plus, Search, Sparkles, Star, X } from "lucide-react";
import { categories, type MenuItem } from "../data/menu";
import { useCart } from "../store/cart";
import Reveal from "./Reveal";

/* ---------------- veg mark ---------------- */
function VegMark() {
  return (
    <span
      title="Pure vegetarian"
      className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[4px] border-[1.5px] border-green-700"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-green-700" />
    </span>
  );
}

/* ---------------- item row ---------------- */
function ItemRow({ item }: { item: MenuItem }) {
  const { add } = useCart();
  const [optIdx, setOptIdx] = useState(0);

  const hasOptions = !!item.options?.length;
  const activeOption = hasOptions ? item.options![optIdx] : null;
  const price = activeOption ? activeOption.price : item.price!;

  const handleAdd = () => {
    add({
      name: item.name,
      price,
      option: activeOption ? activeOption.label : undefined,
    });
  };

  return (
    <div className="group flex items-start gap-3 rounded-2xl border border-transparent px-2.5 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f3e4cc] hover:bg-white hover:shadow-[0_10px_32px_rgba(154,84,26,0.10)] sm:px-3">
      <VegMark />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[15px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
            {item.name}
          </span>
          {item.tag && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider ${
                item.tag === "Bestseller"
                  ? "bg-brand-soft text-brand"
                  : "bg-honey-soft text-[#9a6b0f]"
              }`}
            >
              {item.tag === "Bestseller" ? (
                <Star className="h-2.5 w-2.5 fill-current" />
              ) : (
                <Sparkles className="h-2.5 w-2.5" />
              )}
              {item.tag}
            </span>
          )}
          <span className="leader hidden flex-1 sm:block" />
          <span className="ml-auto whitespace-nowrap font-display text-[15px] font-bold text-brand sm:ml-0">
            ₹{price}
          </span>
        </div>

        {hasOptions && (
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {item.options!.map((opt, i) => (
              <button
                key={opt.label}
                onClick={() => setOptIdx(i)}
                className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all active:scale-95 ${
                  i === optIdx
                    ? "border-ink bg-ink text-cream"
                    : "border-[#e5d5bb] bg-white text-ink/60 hover:border-ink/40 hover:text-ink"
                }`}
              >
                {opt.label} · ₹{opt.price}
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={handleAdd}
        aria-label={`Add ${item.name} to order`}
        className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-brand/25 bg-white text-brand transition-all hover:rotate-90 hover:border-brand hover:bg-brand hover:text-white active:scale-90 sm:h-9 sm:w-9"
      >
        <Plus className="h-4.5 w-4.5" />
      </button>
    </div>
  );
}

/* ---------------- section ---------------- */
export default function MenuSection() {
  const [active, setActive] = useState(categories[0].id);
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!q) return categories;
    return categories
      .map((c) => ({
        ...c,
        items: c.items.filter((i) => i.name.toLowerCase().includes(q)),
      }))
      .filter((c) => c.items.length > 0);
  }, [q]);

  const matchCount = useMemo(
    () => filtered.reduce((n, c) => n + c.items.length, 0),
    [filtered]
  );

  /* scroll spy */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id.replace("cat-", ""));
          }
        }
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    categories.forEach((c) => {
      const el = document.getElementById(`cat-${c.id}`);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* keep active chip in view */
  useEffect(() => {
    const el = document.getElementById(`chip-${active}`);
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

  return (
    <section id="menu" className="relative bg-cream py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* heading */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-brand">
            <span className="h-px w-8 bg-brand/40" />
            Our Menu
            <span className="h-px w-8 bg-brand/40" />
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Made fresh. Served fast.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/60">
            From cheesy burgers to tandoori maggi —{" "}
            <span className="font-semibold text-ink">everything under ₹200</span>, made to
            order off the truck.
          </p>

          {/* search — 16px prevents iOS zoom-on-focus */}
          <div className="relative mx-auto mt-7 max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink/35" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search maggi, momos, fries…"
              className="w-full rounded-full border-2 border-[#f0dcc4] bg-white py-3 pl-11 pr-10 text-base font-medium text-ink placeholder:text-ink/35 focus:border-brand/50 focus:outline-none focus:ring-4 focus:ring-brand/10"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-ink/5 text-ink/50 transition hover:bg-ink/10 hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </Reveal>
      </div>

      {/* sticky category chips */}
      <div className="sticky top-[68px] z-30 border-b border-[#f0dcc4] bg-cream/95 backdrop-blur-md sm:top-[72px]">
        <div className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-3 py-3 sm:px-6 lg:px-8">
          {categories.map((c) => (
            <a
              key={c.id}
              id={`chip-${c.id}`}
              href={`#cat-${c.id}`}
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-semibold transition-all ${
                active === c.id && !q
                  ? "border-brand bg-brand text-white shadow-lg shadow-brand/25"
                  : "border-[#f0dcc4] bg-white text-ink/65 hover:border-brand/40 hover:text-brand"
              }`}
            >
              <c.icon className="h-3.5 w-3.5" />
              {c.short}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {q && (
          <p className="pt-8 text-center text-sm font-medium text-ink/60">
            {matchCount > 0 ? (
              <>
                Found <span className="font-bold text-brand">{matchCount}</span> dish
                {matchCount !== 1 ? "es" : ""} matching “{query.trim()}”
              </>
            ) : (
              <>
                No dishes found for “{query.trim()}” — try “maggi” or “paneer”.
              </>
            )}
          </p>
        )}

        {filtered.map((cat, idx) => (
          <section
            key={cat.id}
            id={`cat-${cat.id}`}
            className={`scroll-mt-[140px] sm:scroll-mt-[144px] ${idx === 0 ? "pt-12" : "pt-14 sm:pt-16"}`}
          >
            <Reveal>
              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/25">
                  <cat.icon className="h-5.5 w-5.5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[1.4rem] font-bold leading-tight tracking-tight text-ink sm:text-[1.7rem]">
                    {cat.name}
                  </h3>
                  <p className="text-[13px] text-ink/55 sm:text-sm">{cat.blurb}</p>
                </div>
                <span className="ml-auto hidden shrink-0 rounded-full bg-honey-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9a6b0f] sm:block">
                  {cat.items.length} items
                </span>
              </div>
            </Reveal>

            <div className="mt-5 grid gap-x-10 sm:mt-6 md:grid-cols-2">
              {cat.items.map((item) => (
                <ItemRow key={item.name} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
