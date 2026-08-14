import { Phone } from "lucide-react";
import { PHONE_TEL } from "../data/menu";

export default function FloatingCall() {
  return (
    <a
      href={PHONE_TEL}
      aria-label="Call The Food Truck"
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-[calc(1.25rem+env(safe-area-inset-right))] z-40 grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-xl shadow-brand/40 transition-transform hover:scale-105 active:scale-95 md:hidden"
    >
      <span className="animate-ping-soft absolute inset-0 rounded-full bg-brand" />
      <Phone className="relative h-6 w-6" />
    </a>
  );
}
