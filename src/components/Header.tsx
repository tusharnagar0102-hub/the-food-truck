import { useEffect, useState } from "react";
import { Menu as MenuIcon, Phone, ShoppingBag, X } from "lucide-react";
import { useCart } from "../store/cart";
import { PHONE_DISPLAY, PHONE_TEL } from "../data/menu";

const links = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#reviews" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const { count, setOpen: setCartOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#f0e2cd] bg-cream/90 shadow-[0_8px_30px_rgba(154,84,26,0.08)] backdrop-blur-md"
          : "bg-cream/60 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-2 px-3 sm:h-[72px] sm:gap-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#home" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
          <span className="relative shrink-0">
            <img
              src="/images/logo.png"
              alt="The Food Truck logo"
              className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-md shadow-brand/20 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105 sm:h-11 sm:w-11"
            />
            <span className="absolute inset-0 rounded-full ring-2 ring-honey/60 ring-offset-2 ring-offset-cream" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-[15px] font-bold tracking-tight text-ink sm:text-[17px]">
              The Food Truck
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-brand sm:block">
              Wheels of Food Secrets
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-ink/70 transition-colors hover:bg-brand-soft hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Cart */}
          <button
            onClick={() => setCartOpen(true)}
            aria-label="Open your order"
            className="relative grid h-10 w-10 place-items-center rounded-full border-2 border-[#f0dcc4] bg-white text-ink transition-all hover:border-brand/40 hover:text-brand active:scale-95 sm:h-11 sm:w-11"
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span
                key={count}
                className="absolute -right-1 -top-1 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-white shadow-md"
              >
                {count}
              </span>
            )}
          </button>

          {/* Call CTA */}
          <a
            href={PHONE_TEL}
            className="hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition-all hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-xl hover:shadow-brand/30 active:translate-y-0 md:inline-flex"
          >
            <Phone className="h-4 w-4" />
            {PHONE_DISPLAY}
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setNavOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={navOpen}
            className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#f0dcc4] bg-white text-ink transition-all hover:border-brand/40 hover:text-brand active:scale-95 sm:h-11 sm:w-11 lg:hidden"
          >
            {navOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav panel */}
      {navOpen && (
        <div className="animate-slide-down max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-[#f0e2cd] bg-cream px-4 pb-6 pt-3 shadow-xl lg:hidden">
          <nav className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setNavOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-medium text-ink/80 transition-colors hover:bg-brand-soft hover:text-brand active:bg-brand-soft"
              >
                {link.label}
                <span className="text-ink/25">→</span>
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2.5">
            <a
              href="#menu"
              onClick={() => setNavOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-brand"
            >
              <ShoppingBag className="h-4 w-4" />
              Order Now
            </a>
            <a
              href={PHONE_TEL}
              className="flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark"
            >
              <Phone className="h-4 w-4" />
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
