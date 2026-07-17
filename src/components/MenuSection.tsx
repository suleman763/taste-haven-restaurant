import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Heart, ShoppingBag, Star, Sparkles, Filter, CheckCircle2 } from "lucide-react";
import { MENU_ITEMS } from "../data";
import { MenuItem } from "../types";

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
  onToggleWishlist: (itemId: string) => void;
  wishlist: string[];
}

export default function MenuSection({ onAddToCart, onToggleWishlist, wishlist }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [feedbackItem, setFeedbackItem] = useState<string | null>(null);

  const categories = [
    { id: "all", name: "All Platelets" },
    { id: "starters", name: "Starters" },
    { id: "main", name: "Main Course" },
    { id: "pizza", name: "Gourmet Pizza" },
    { id: "burgers", name: "Bespoke Burgers" },
    { id: "desserts", name: "Lux Dessert" },
    { id: "drinks", name: "Mixology & Drinks" },
  ];

  // Filtering Logic
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCartClick = (item: MenuItem) => {
    onAddToCart(item);
    setFeedbackItem(item.id);
    setTimeout(() => setFeedbackItem(null), 1500);
  };

  return (
    <section id="menu" className="py-24 bg-neutral-50 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-100 border-t border-b border-neutral-150 dark:border-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold-600 dark:text-gold-400 font-mono tracking-widest text-xs uppercase font-semibold">
            Taste Haven Dining
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mt-2 text-neutral-900 dark:text-white">
            The Culinary Catalogue
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-3 font-light">
            Indulge in seasonal preparations curated by Chef Marcus Sterling, balancing visual beauty with exceptional flavors.
          </p>
        </div>

        {/* Search and Filters Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          {/* Categories Horizontal Scroller */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-3 md:pb-0 scrollbar-none max-w-full -mx-4 px-4 md:mx-0 md:px-0">
            <div className="flex space-x-1.5 whitespace-nowrap">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  id={`cat-btn-${cat.id}`}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-300 focus:outline-none ${
                    activeCategory === cat.id
                      ? "bg-gold-500 text-neutral-950 shadow-md shadow-gold-500/10 font-semibold"
                      : "bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:border-gold-500/35 hover:bg-gold-500/5"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-neutral-400" />
            <input
              id="menu-search-input"
              type="text"
              placeholder="Search dishes, ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-750 rounded-full text-sm placeholder-neutral-400 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/40 transition-all text-neutral-800 dark:text-white shadow-sm"
            />
          </div>
        </div>

        {/* Menu Items Grid */}
        <motion.div
          id="menu-items-grid"
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isFav = wishlist.includes(item.id);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white dark:bg-neutral-850 rounded-2xl overflow-hidden border border-neutral-150 dark:border-neutral-800 shadow-md hover:shadow-xl transition-all duration-300 hover:border-gold-500/30 flex flex-col justify-between"
                >
                  {/* Image & Badges */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                      {item.isSpecial ? (
                        <span className="bg-gold-500 text-neutral-950 text-[10px] font-bold uppercase px-2.5 py-1 rounded-md tracking-wider shadow-sm flex items-center gap-1">
                          <Sparkles className="h-3 w-3 fill-current" />
                          Chef's Choice
                        </span>
                      ) : (
                        <span></span>
                      )}

                      {/* Wishlist Heart Toggle */}
                      <button
                        id={`wishlist-toggle-${item.id}`}
                        onClick={() => onToggleWishlist(item.id)}
                        className={`p-2 rounded-full backdrop-blur-md shadow-md focus:outline-none transition-all duration-300 ${
                          isFav
                            ? "bg-red-500 text-white hover:bg-red-600 scale-110"
                            : "bg-white/85 hover:bg-white text-neutral-600 hover:text-red-500"
                        }`}
                        aria-label="Add to favorites"
                      >
                        <Heart className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} />
                      </button>
                    </div>

                    {/* Bottom Badges */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white">
                      <div className="flex items-center space-x-1.5 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded text-xs">
                        <Star className="h-3 w-3 fill-current text-gold-400" />
                        <span className="font-semibold text-gold-100">{item.rating}</span>
                      </div>
                      {item.calories && (
                        <span className="text-[10px] bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded font-mono text-neutral-200">
                          {item.calories} kcal
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Description Info */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      {/* Dietary Badges */}
                      {item.dietary && item.dietary.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                          {item.dietary.map((d) => (
                            <span
                              key={d}
                              className="text-[9px] font-mono tracking-wide px-1.5 py-0.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 rounded"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      )}

                      <h3 className="text-xl font-serif font-bold text-neutral-900 dark:text-white group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors mb-2">
                        {item.name}
                      </h3>
                      <p className="text-xs sm:text-sm font-light text-neutral-500 dark:text-neutral-400 leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>

                    {/* Bottom controls */}
                    <div className="flex items-center justify-between border-t border-neutral-100 dark:border-neutral-800/60 pt-4 mt-2">
                      <span className="text-2xl font-serif font-bold text-neutral-900 dark:text-gold-400">
                        ${item.price.toFixed(2)}
                      </span>

                      <button
                        id={`add-to-cart-${item.id}`}
                        onClick={() => handleAddToCartClick(item)}
                        className={`px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm flex items-center gap-1.5 transition-all duration-300 focus:outline-none ${
                          feedbackItem === item.id
                            ? "bg-green-600 text-white scale-95 shadow-md shadow-green-500/20"
                            : "bg-neutral-900 dark:bg-neutral-800 hover:bg-gold-500 hover:text-neutral-950 dark:hover:bg-gold-500 text-white shadow-sm"
                        }`}
                      >
                        {feedbackItem === item.id ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-4 w-4" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-neutral-500 dark:text-neutral-400 font-light">No gourmet items match your search. Try search names like "Truffle", "Salmon", or "Signature".</p>
          </div>
        )}
      </div>
    </section>
  );
}
