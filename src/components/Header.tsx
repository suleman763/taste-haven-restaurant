import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon, ShoppingBag, Heart, Menu, X, Utensils, Sparkles } from "lucide-react";
import { CartItem } from "../types";

interface HeaderProps {
  cart: CartItem[];
  wishlistCount: number;
  onCartToggle: () => void;
  onWishlistToggle: () => void;
  darkMode: boolean;
  onThemeToggle: () => void;
  onNavClick: (sectionId: string) => void;
}

export default function Header({
  cart,
  wishlistCount,
  onCartToggle,
  onWishlistToggle,
  darkMode,
  onThemeToggle,
  onNavClick,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Menu", id: "menu" },
    { name: "AI Culinary Studio", id: "ai-studio", highlight: true },
    { name: "Offers", id: "offers" },
    { name: "Gallery", id: "gallery" },
    { name: "Reviews", id: "reviews" },
    { name: "Book Table", id: "book" },
    { name: "FAQ", id: "faq" },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavClick(id);
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 dark:bg-neutral-950/95 shadow-md py-3 backdrop-blur-md border-b border-gold-500/10"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            id="logo-btn"
            onClick={() => handleLinkClick("home")}
            className="flex items-center space-x-2 text-left focus:outline-none"
          >
            <div className="p-2 bg-gradient-to-br from-gold-500 to-amber-700 text-white rounded-xl shadow-lg shadow-gold-500/20">
              <Utensils className="h-6 w-6" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
                Taste <span className="text-gold-500">Haven</span>
              </span>
              <p className="text-[9px] uppercase tracking-widest text-gold-600 dark:text-gold-400 font-medium font-mono leading-none">
                Gourmet Dining
              </p>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => handleLinkClick(link.id)}
                className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all focus:outline-none ${
                  link.highlight
                    ? "text-gold-600 dark:text-gold-400 flex items-center gap-1 font-semibold hover:bg-gold-500/10"
                    : "text-neutral-600 dark:text-neutral-300 hover:text-gold-500 dark:hover:text-gold-400 hover:bg-neutral-100 dark:hover:bg-neutral-900"
                }`}
              >
                {link.highlight && <Sparkles className="h-3 w-3 animate-pulse text-gold-500" />}
                {link.name}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Theme Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={onThemeToggle}
              className="p-2 text-neutral-600 dark:text-neutral-300 hover:text-gold-500 dark:hover:text-gold-400 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all focus:outline-none"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Wishlist Trigger */}
            <button
              id="wishlist-trigger-btn"
              onClick={onWishlistToggle}
              className="p-2 relative text-neutral-600 dark:text-neutral-300 hover:text-gold-500 dark:hover:text-gold-400 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all focus:outline-none"
              aria-label="View favorites"
            >
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center animate-bounce">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Trigger */}
            <button
              id="cart-trigger-btn"
              onClick={onCartToggle}
              className="p-2 relative bg-gold-500 hover:bg-gold-600 text-white rounded-lg shadow-md shadow-gold-500/20 hover:shadow-gold-500/30 transition-all duration-300 focus:outline-none"
              aria-label="View shopping cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-gold-500 shadow-sm">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-neutral-600 dark:text-neutral-300 hover:text-gold-500 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[60px] z-30 bg-white dark:bg-neutral-950 shadow-xl border-b border-neutral-200 dark:border-neutral-900 lg:hidden"
          >
            <nav className="max-w-7xl mx-auto px-4 py-6 flex flex-col space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  id={`mobile-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all ${
                    link.highlight
                      ? "bg-gold-500/10 text-gold-600 dark:text-gold-400 font-bold flex items-center gap-2"
                      : "text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-gold-500"
                  }`}
                >
                  {link.highlight && <Sparkles className="h-4 w-4 text-gold-500" />}
                  {link.name}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
