import { useEffect, useMemo } from "react";
import { MessageCircle, Minus, Phone, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "../store/cart";
import { PHONE_TEL, WHATSAPP_NUMBER } from "../data/menu";

export default function CartDrawer() {
  const { open, setOpen, lines, total, count, add, dec, remove, clear } = useCart();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const waHref = useMemo(() => {
    const items = lines
      .map(
        (l) =>
          `- ${l.qty} x ${l.name}${l.option ? ` (${l.option})` : ""} — ₹${l.qty * l.price}`
      )
      .join("\n");
    const text = `Hello The Food Truck! I'd like to place an order:\n\n${items}\n\nTotal: ₹${total}\n\nName:\nPickup or Delivery:`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }, [lines, total]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70]">
      {/* backdrop */}
      <button
        aria-label="Close order drawer"
        onClick={() => setOpen(false)}
        className="animate-fade-in absolute inset-0 h-full w-full cursor-default bg-ink/50 backdrop-blur-sm"
      />

      {/* panel */}
      <aside className="animate-slide-in-right absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl">
        <header className="flex items-center justify-between border-b border-[#f0dcc4] px-4 py-4 sm:px-5">
          <h2 className="flex items-center gap-2.5 font-display text-lg font-bold text-ink">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-soft text-brand">
              <ShoppingBag className="h-4.5 w-4.5" />
            </span>
            Your Order
            {count > 0 && (
              <span className="rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-bold text-white">
                {count}
              </span>
            )}
          </h2>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="grid h-10 w-10 place-items-center rounded-full bg-ink/5 text-ink/60 transition hover:bg-ink/10 hover:text-ink active:scale-90"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full border-2 border-dashed border-[#e3cfae] bg-white text-[#c9ab77]">
              <ShoppingBag className="h-8 w-8" />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-ink">Your tray is empty</p>
              <p className="mt-1 text-sm leading-relaxed text-ink/55">
                Add some maggi, momos or cheesy fries — the truck is ready when you are.
              </p>
            </div>
            <a
              href="#menu"
              onClick={() => setOpen(false)}
              className="rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark active:scale-95"
            >
              Browse the Menu
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-5 sm:px-5">
              {lines.map((line) => (
                <div
                  key={line.key}
                  className="rounded-2xl border border-[#f0dcc4] bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold leading-snug text-ink">{line.name}</p>
                      <p className="mt-0.5 text-[11px] font-medium text-ink/50">
                        {line.option ? `${line.option} · ` : ""}₹{line.price} each
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-display text-sm font-bold text-brand">
                        ₹{line.qty * line.price}
                      </span>
                      <button
                        onClick={() => remove(line.key)}
                        aria-label={`Remove ${line.name}`}
                        className="grid h-8 w-8 place-items-center rounded-full text-ink/30 transition hover:bg-brand-soft hover:text-brand active:scale-90"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => dec(line.key)}
                        aria-label="Decrease quantity"
                        className="grid h-8 w-8 place-items-center rounded-full border border-[#e9d9bd] text-ink/60 transition hover:border-brand hover:text-brand active:scale-90"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center font-display text-sm font-bold text-ink">
                        {line.qty}
                      </span>
                      <button
                        onClick={() =>
                          add({ name: line.name, price: line.price, option: line.option })
                        }
                        aria-label="Increase quantity"
                        className="grid h-8 w-8 place-items-center rounded-full border border-[#e9d9bd] text-ink/60 transition hover:border-brand hover:text-brand active:scale-90"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-ink/40">
                      {line.qty} {line.qty === 1 ? "plate" : "plates"}
                    </span>
                  </div>
                </div>
              ))}

              <button
                onClick={clear}
                className="mx-auto flex items-center gap-1.5 pt-1 text-xs font-medium text-ink/40 transition hover:text-brand"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear order
              </button>
            </div>

            <footer className="border-t border-[#f0dcc4] bg-white px-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-5 sm:px-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-ink/60">Total</span>
                <span className="font-display text-2xl font-extrabold text-ink">₹{total}</span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-ink/45">
                Pay on pickup or delivery. Final total is confirmed on the call.
              </p>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#1da851] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#1da851]/30 transition-all hover:-translate-y-0.5 hover:bg-[#169045] active:translate-y-0"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                Order on WhatsApp
              </a>
              <a
                href={PHONE_TEL}
                className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink/10 py-3.5 text-sm font-semibold text-ink transition-all hover:border-brand hover:text-brand"
              >
                <Phone className="h-4 w-4" />
                Call to Order
              </a>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
