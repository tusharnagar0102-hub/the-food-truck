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
        
        {/* Developer Credit Section */}
        <div className="bg-black/90 text-white text-center py-3 text-sm border-t border-white/10">
          <p>
            Designed & Developed by <span className="font-bold text-amber-400">Tushar Nagar</span> |{" "}
            <a
              href="https://instagram.com/tushar_nagar_12"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-pink-400 hover:text-pink-300 transition-colors font-medium ml-1"
            >
              📸 Instagram (@tushar_nagar_12)
            </a>
          </p>
        </div>

        <CartDrawer />
        <FloatingCall />
      </div>
    </CartProvider>
  );
}
