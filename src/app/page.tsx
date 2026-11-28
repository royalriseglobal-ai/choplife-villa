import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import VibeAndReviews from "@/components/VibeAndReviews";
import LocationFooter from "@/components/LocationFooter";
import CartDrawer from "@/components/CartDrawer";
import BookingModal from "@/components/BookingModal";

export default function HomePage() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-espresso text-cream">
        <Navbar />
        <main>
          <Hero />
          <MenuSection />
          <VibeAndReviews />
        </main>
        <LocationFooter />
        <CartDrawer />
        <BookingModal />
      </div>
    </CartProvider>
  );
}