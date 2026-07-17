import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import MenuSection from "./components/MenuSection";
import AiStudio from "./components/AiStudio";
import ReservationSection from "./components/ReservationSection";
import ReviewsSection from "./components/ReviewsSection";
import GallerySection from "./components/GallerySection";
import FooterSections from "./components/FooterSections";
import CartDrawer from "./components/CartDrawer";
import { CartItem, MenuItem } from "./types";
import { ArrowUp, Award } from "lucide-react";

export default function App() {
  // 1. STATE INITIALIZERS (Persistent from localStorage where sensible)
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("tastehaven_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem("tastehaven_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("tastehaven_theme");
    return saved === "dark";
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [loadingApp, setLoadingApp] = useState(true);

  // 2. PERSISTENCE SYNCHRONIZERS
  useEffect(() => {
    localStorage.setItem("tastehaven_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("tastehaven_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("tastehaven_theme", darkMode ? "dark" : "light");
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  // App loader
  useEffect(() => {
    const timer = setTimeout(() => setLoadingApp(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Back-to-top sensor
  useEffect(() => {
    const handleScroll = () => {
      setScrolledPastHero(window.scrollY > window.innerHeight * 0.75);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 3. SERVICE FUNCTIONS
  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.menuItem.id === item.id);
      if (exists) {
        return prev.map((i) =>
          i.menuItem.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { id: item.id, menuItem: item, quantity: 1, isCustom: item.id.startsWith("custom-") }];
    });
  };

  const handleAddCustomToCart = (customItem: MenuItem) => {
    setCart((prev) => [
      ...prev,
      { id: customItem.id, menuItem: customItem, quantity: 1, isCustom: true }
    ]);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleToggleWishlist = (itemId: string) => {
    setWishlist((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const handleThemeToggle = () => {
    setDarkMode(!darkMode);
  };

  const handleNavClick = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 4. MAIN LAYOUT RENDER
  if (loadingApp) {
    return (
      <div className="fixed inset-0 z-50 bg-neutral-950 flex flex-col items-center justify-center text-center">
        <div className="relative mb-6">
          <div className="p-4 bg-gradient-to-br from-gold-500 to-amber-700 text-white rounded-2xl shadow-2xl animate-pulse">
            <Award className="h-10 w-10 text-white" />
          </div>
          {/* Circular spinner ring */}
          <div className="absolute -inset-2.5 rounded-3xl border-2 border-gold-500/20 border-t-gold-500 animate-spin"></div>
        </div>
        <h2 className="font-serif font-bold text-2xl tracking-wide text-white">Taste Haven</h2>
        <p className="text-[10px] font-mono tracking-widest text-gold-500 uppercase mt-1">Culinary Sincerity Awaits</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-neutral-950 font-sans text-neutral-800 dark:text-neutral-100 transition-colors duration-300">
      
      {/* Primary Sticky Header */}
      <Header
        cart={cart}
        wishlistCount={wishlist.length}
        onCartToggle={() => setCartOpen(true)}
        onWishlistToggle={() => setWishlistOpen(true)}
        darkMode={darkMode}
        onThemeToggle={handleThemeToggle}
        onNavClick={handleNavClick}
      />

      {/* Main Page Layout Sections */}
      <main className="flex-grow">
        {/* Home/Hero Section */}
        <Hero onNavClick={handleNavClick} />

        {/* Story & About Us */}
        <AboutUs />

        {/* Interactive Menu Section */}
        <MenuSection
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlist={wishlist}
        />

        {/* AI Culinary Studio */}
        <AiStudio onAddCustomToCart={handleAddCustomToCart} />

        {/* Booking & Event Planner Section */}
        <ReservationSection />

        {/* Testimonials Reviews Section */}
        <ReviewsSection />

        {/* Masonry Lightbox Gallery */}
        <GallerySection />

        {/* FAQ, Operating Hours, Map, Footer subscription */}
        <FooterSections onNavClick={handleNavClick} />
      </main>

      {/* Cart Drawer & Wishlist Overlay Panel */}
      <CartDrawer
        cartOpen={cartOpen}
        onCartClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        wishlistOpen={wishlistOpen}
        onWishlistClose={() => setWishlistOpen(false)}
        wishlist={wishlist}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      {/* Sticky Back-To-Top Button */}
      {scrolledPastHero && (
        <button
          id="back-to-top-btn"
          onClick={handleScrollToTop}
          className="fixed bottom-24 right-6 z-40 p-3 bg-neutral-900 hover:bg-gold-500 text-white hover:text-neutral-950 rounded-full shadow-2xl transition-all hover:scale-105 border border-neutral-800 hover:border-gold-500/25 focus:outline-none flex items-center justify-center cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

    </div>
  );
}
