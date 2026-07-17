import { motion } from "motion/react";
import { Award, ShieldCheck, ChefHat, Sparkles, Heart } from "lucide-react";
import { CHEFS_TEAM } from "../data";

export default function AboutUs() {
  const badges = [
    { icon: Award, title: "Artisanal Integrity", desc: "Every sauce is handmade; every reduction is slow-simmered for up to 36 hours." },
    { icon: ShieldCheck, title: "100% Organic Sourcing", desc: "Heirloom greens, grains, and herbs harvested daily from certified boutique estates." },
    { icon: ChefHat, title: "Michelin Pedigree", desc: "Under the direct command of Executive Chef Marcus Sterling, classically trained in Paris." },
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center mb-24">
          
          {/* Text Content */}
          <div className="lg:col-span-7">
            <span className="text-gold-600 dark:text-gold-400 font-mono tracking-widest text-xs uppercase font-semibold block mb-2">
              Our Culinary Journey
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-6 text-neutral-900 dark:text-white">
              Savor the Symphony of <br />
              <span className="gold-gradient-text font-serif">Aromatics & Artistry</span>
            </h2>
            <p className="text-neutral-600 dark:text-neutral-300 font-light leading-relaxed mb-6">
              Taste Haven was established in 2008 with a simple, uncompromising vision: to liberate gourmet cooking from stuffy protocols, while elevating ingredient sourcing to a sacred science. Our kitchen does not merely cook; we translate micro-seasons onto your plate.
            </p>
            <p className="text-neutral-600 dark:text-neutral-300 font-light leading-relaxed mb-8">
              We collaborate exclusively with single-origin honey collectors, wild foragers, and organic family farms. The result is an award-winning gastronomic odyssey that honors historical cooking methods, refined through modern molecular science.
            </p>

            {/* Badges Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {badges.map((badge, idx) => {
                const IconComp = badge.icon;
                return (
                  <div key={idx} className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-100 dark:border-neutral-900">
                    <div className="p-2 bg-gold-500/10 text-gold-600 dark:text-gold-400 rounded-lg inline-block mb-3">
                      <IconComp className="h-5 w-5" />
                    </div>
                    <h4 className="font-semibold text-sm mb-1 text-neutral-900 dark:text-neutral-100">{badge.title}</h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-normal">{badge.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Side Presentation Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-gold-500/15">
              <img
                src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800"
                alt="Chef Marc Prep"
                className="w-full aspect-[4/5] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent"></div>
              
              {/* Overlapping Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-neutral-900/90 backdrop-blur-md rounded-xl border border-gold-500/20 text-white flex items-center space-x-4">
                <div className="p-3 bg-gold-500 text-neutral-950 rounded-lg">
                  <ChefHat className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-gold-400">Marcus Sterling</h4>
                  <p className="text-xs text-neutral-300">Executive Chef & Alchemist</p>
                </div>
              </div>
            </div>
            
            {/* Absolute accent shapes */}
            <div className="absolute -top-6 -left-6 w-16 h-16 border-t-2 border-l-2 border-gold-500/40 rounded-tl-2xl"></div>
            <div className="absolute -bottom-6 -right-6 w-16 h-16 border-b-2 border-r-2 border-gold-500/40 rounded-br-2xl"></div>
          </div>
        </div>

        {/* Chef Team Section */}
        <div className="mt-32">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold-600 dark:text-gold-400 font-mono tracking-widest text-xs uppercase font-semibold">
              The Guild of Taste
            </span>
            <h3 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight mt-2 text-neutral-900 dark:text-white">
              Meet Our Culinary Visionaries
            </h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-3 font-light">
              Our kitchen is staffed by a collective of Michelin-pedigree artists dedicated to redefining flavor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CHEFS_TEAM.map((chef, idx) => (
              <motion.div
                key={chef.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative rounded-2xl overflow-hidden bg-neutral-50 dark:bg-neutral-900/30 border border-neutral-100 dark:border-neutral-900 shadow-lg hover:shadow-xl hover:border-gold-500/30 transition-all duration-300"
              >
                <div className="h-72 overflow-hidden relative">
                  <img
                    src={chef.image}
                    alt={chef.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-60"></div>
                  
                  {/* Signature badge */}
                  <div className="absolute bottom-4 left-4 bg-gold-500/95 backdrop-blur-sm text-neutral-950 font-mono text-[10px] uppercase font-semibold px-2.5 py-1 rounded-md tracking-wider">
                    Sig: {chef.signature}
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-gold-600 dark:text-gold-400 font-mono text-xs font-medium uppercase tracking-wider block mb-1">
                    {chef.role}
                  </span>
                  <h4 className="text-xl font-serif font-bold text-neutral-900 dark:text-white mb-2">
                    {chef.name}
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
                    {chef.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
