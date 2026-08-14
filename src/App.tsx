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
        <CartDrawer />
        <FloatingCall />
      </div>
    </CartProvider>
  );
}
