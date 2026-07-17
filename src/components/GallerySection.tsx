import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from "lucide-react";
import { GALLERY_ITEMS } from "../data";

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filtering
  const filteredGallery = GALLERY_ITEMS.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredGallery.length);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length
    );
  };

  const categories = [
    { id: "all", name: "All Gallery" },
    { id: "plates", name: "Plates & Dishes" },
    { id: "interior", name: "Dining Hall" },
    { id: "chef", name: "Culinary Staff" },
  ];

  return (
    <section id="gallery" className="py-24 bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold-600 dark:text-gold-400 font-mono tracking-widest text-xs uppercase font-semibold">
            Visual Plating
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mt-2 text-neutral-900 dark:text-white">
            Taste Haven Gallery
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-3 font-light">
            An visual inspection of our tableside decor, kitchen performance, and Michelin-plated items.
          </p>
        </div>

        {/* Gallery Filter Tabs */}
        <div className="flex justify-center space-x-1.5 mb-12 overflow-x-auto pb-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`gal-btn-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all focus:outline-none ${
                activeCategory === cat.id
                  ? "bg-gold-500 text-neutral-950 shadow-md font-semibold"
                  : "bg-neutral-50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:bg-gold-500/5 border border-neutral-100 dark:border-neutral-900"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Masonry/Responsive Grid */}
        <motion.div
          id="gallery-grid"
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((img, idx) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightboxIndex(idx)}
                className="group relative h-72 rounded-2xl overflow-hidden shadow-md cursor-pointer border border-neutral-100 dark:border-neutral-900"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="p-2 bg-gold-500 text-neutral-950 rounded-lg w-9 h-9 flex items-center justify-center mb-3">
                    <Maximize2 className="h-4.5 w-4.5" />
                  </div>
                  <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest block mb-1">
                    {img.category}
                  </span>
                  <h4 className="font-serif font-bold text-sm sm:text-base text-white leading-snug">
                    {img.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* LIGHTBOX MODAL OVERLAY */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4">
              {/* Close Button */}
              <button
                id="lightbox-close-btn"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 p-2 bg-neutral-900 border border-neutral-850 rounded-xl text-neutral-400 hover:text-white hover:border-gold-500 transition-all focus:outline-none cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Prev Button */}
              <button
                id="lightbox-prev-btn"
                onClick={handlePrev}
                className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-neutral-900 hover:bg-gold-500 hover:text-neutral-950 rounded-full border border-neutral-850 text-neutral-400 transition-all focus:outline-none cursor-pointer"
                aria-label="Previous Image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              {/* Main Image Container */}
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-4xl w-full max-h-[75vh] flex flex-col items-center"
              >
                <img
                  src={filteredGallery[lightboxIndex]?.url}
                  alt={filteredGallery[lightboxIndex]?.title}
                  className="max-w-full max-h-[70vh] object-contain rounded-xl shadow-2xl border-4 border-neutral-900"
                />
                
                {/* Image Details */}
                <div className="text-center mt-6 max-w-lg">
                  <span className="text-[10px] font-mono text-gold-500 uppercase tracking-widest block mb-1">
                    {filteredGallery[lightboxIndex]?.category}
                  </span>
                  <h3 className="font-serif font-bold text-lg sm:text-xl text-white">
                    {filteredGallery[lightboxIndex]?.title}
                  </h3>
                </div>
              </motion.div>

              {/* Next Button */}
              <button
                id="lightbox-next-btn"
                onClick={handleNext}
                className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-neutral-900 hover:bg-gold-500 hover:text-neutral-950 rounded-full border border-neutral-850 text-neutral-400 transition-all focus:outline-none cursor-pointer"
                aria-label="Next Image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
