import { CartProvider } from "./store/cart";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import MenuSection from "./components/MenuSection";
import Reviews from "./components/Reviews";
import About from "./components/About";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import FloatingCall from "./components/FloatingCall";

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen overflow-x-clip bg-cream font-body text-ink">
        <Header />
        <main>
          <Hero />
          <Marquee />
          <MenuSection />
          <Reviews />
          <About />
        </main>
        <Footer />
        
        {/* Theme Matched Developer Credit */}
        <div className="bg-cream border-t border-ink/10 py-4 text-center text-xs sm:text-sm text-ink/80 tracking-wide">
          <p>
            Designed & Developed by{" "}
            <span className="font-bold text-[#b91c1c]">Tushar Nagar</span>
            <span className="mx-2">•</span>
            <a
              href="https://instagram.com/tushar_nagar_12"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#b91c1c] hover:underline transition-all"
            >
              Instagram tushar_nagar_12
            </a>
          </p>
        </div>

        <CartDrawer />
        <FloatingCall />
      </div>
    </CartProvider>
  );
}
