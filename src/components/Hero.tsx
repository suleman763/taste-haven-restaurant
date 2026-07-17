import { motion } from "motion/react";
import { ChefHat, Calendar, Sparkles, Star, Award, ShieldCheck, Clock } from "lucide-react";

interface HeroProps {
  onNavClick: (sectionId: string) => void;
}

export default function Hero({ onNavClick }: HeroProps) {
  const stats = [
    { value: "3", label: "Michelin Stars", icon: Star, suffix: "" },
    { value: "18", label: "Years of Culinary Legacy", icon: Award, suffix: "+" },
    { value: "45", label: "Master Chefs", icon: ChefHat, suffix: "+" },
    { value: "150", label: "Gourmet Reviews", icon: Sparkles, suffix: "K+" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-neutral-950 text-white">
      {/* Background Image with Gold Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1920"
          alt="Fine Dining Table"
          className="w-full h-full object-cover object-center opacity-40 scale-105 animate-subtle-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-neutral-900/40 to-neutral-950"></div>
        {/* Ambient gold glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-grow flex items-center pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-xs uppercase tracking-widest font-mono font-medium mb-6"
          >
            <Sparkles className="h-3 w-3" />
            <span>Voted #1 Culinary Venue of the Year</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7.5xl font-serif font-bold tracking-tight mb-6 leading-tight"
          >
            Taste <span className="gold-gradient-text font-serif">Haven</span>
            <br />
            <span className="text-2xl sm:text-4xl lg:text-5xl font-sans font-light text-neutral-300 block mt-2">
              Fresh Ingredients, Amazing Taste
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-neutral-300 font-light mb-10 max-w-xl leading-relaxed"
          >
            Savor the absolute pinnacle of luxury gastronomy. Indulge in culinary narratives orchestrated by Chef de Cuisine Marcus Sterling, handcrafted from certified organic, local estates.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4"
          >
            <button
              id="hero-reserve-btn"
              onClick={() => onNavClick("book")}
              className="shimmer-btn px-8 py-4 bg-gold-500 hover:bg-gold-600 text-neutral-950 font-semibold rounded-xl shadow-xl shadow-gold-500/20 hover:shadow-gold-500/35 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Calendar className="h-5 w-5" />
              <span>Reserve a Table</span>
            </button>

            <button
              id="hero-menu-btn"
              onClick={() => onNavClick("menu")}
              className="px-8 py-4 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold rounded-xl border border-neutral-800 hover:border-gold-500/40 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span>Explore Menu</span>
            </button>

            <button
              id="hero-ai-btn"
              onClick={() => onNavClick("ai-studio")}
              className="px-6 py-4 bg-gradient-to-r from-purple-900/50 to-amber-900/50 hover:from-purple-900/70 hover:to-amber-900/70 text-gold-300 font-medium rounded-xl border border-gold-500/30 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <Sparkles className="h-4 w-4 text-gold-400 group-hover:rotate-12 transition-transform" />
              <span>AI Culinary Studio</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Stats/Counters Panel */}
      <div className="relative z-10 w-full bg-neutral-900/80 backdrop-blur-md border-t border-neutral-800 py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => {
              const IconComp = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-center space-x-4 border-l border-gold-500/20 pl-4 sm:pl-6 first:border-0"
                >
                  <div className="p-3 bg-neutral-850 rounded-xl text-gold-500">
                    <IconComp className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white leading-none mb-1">
                      {stat.value}
                      <span className="text-gold-500">{stat.suffix}</span>
                    </span>
                    <span className="text-xs text-neutral-400 font-mono tracking-wider uppercase">
                      {stat.label}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
