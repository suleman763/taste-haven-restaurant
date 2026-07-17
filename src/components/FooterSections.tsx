import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, ChevronDown, MapPin, Phone, Mail, Clock, Send, Sparkles, X, CheckCircle, MessageCircle, ArrowRight, Instagram, Facebook } from "lucide-react";
import { FAQ_ITEMS } from "../data";

interface FooterSectionsProps {
  onNavClick: (sectionId: string) => void;
}

export default function FooterSections({ onNavClick }: FooterSectionsProps) {
  // FAQ Accordion State
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  // Newsletter State
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Newsletter Popup State
  const [showPopup, setShowPopup] = useState(false);
  const [popupEmail, setPopupEmail] = useState("");
  const [popupSubscribed, setPopupSubscribed] = useState(false);

  // WhatsApp Chat Bubble State
  const [whatsappChatOpen, setWhatsappChatOpen] = useState(false);

  // Trigger newsletter popup after 8 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeen = localStorage.getItem("tastehaven_popup_seen");
      if (!hasSeen) {
        setShowPopup(true);
      }
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  const handleClosePopup = () => {
    setShowPopup(false);
    localStorage.setItem("tastehaven_popup_seen", "true");
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  const handlePopupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (popupEmail.trim()) {
      setPopupSubscribed(true);
      localStorage.setItem("tastehaven_popup_seen", "true");
      setTimeout(() => setShowPopup(false), 2500);
    }
  };

  const hours = [
    { days: "Mon - Thu", time: "17:00 - 22:30" },
    { days: "Friday", time: "17:00 - 23:30" },
    { days: "Saturday", time: "16:00 - 23:30" },
    { days: "Sunday", time: "16:00 - 22:00" },
  ];

  return (
    <>
      {/* FAQ SECTION */}
      <section id="faq" className="py-24 bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold-600 dark:text-gold-400 font-mono tracking-widest text-xs uppercase font-semibold">
              Patron Enquiries
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mt-2 text-neutral-900 dark:text-white">
              Frequently Asked
            </h2>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-neutral-50 dark:bg-neutral-900/40 rounded-2xl border border-neutral-100 dark:border-neutral-900 overflow-hidden transition-colors"
                >
                  <button
                    id={`faq-btn-${idx}`}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none cursor-pointer"
                  >
                    <span className="font-serif font-semibold text-sm sm:text-base text-neutral-900 dark:text-white flex items-center gap-2.5">
                      <HelpCircle className="h-5 w-5 text-gold-500 shrink-0" />
                      <span>{faq.question}</span>
                    </span>
                    <ChevronDown className={`h-5 w-5 text-neutral-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-gold-500" : ""}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-content-${idx}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-light border-t border-neutral-100 dark:border-neutral-900/80 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="offers" className="py-24 bg-neutral-50 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-100 border-t border-neutral-150 dark:border-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
            {/* Hours & Info (Left Panel) */}
            <div className="lg:col-span-6 space-y-8 flex flex-col justify-between">
              <div>
                <span className="text-gold-600 dark:text-gold-400 font-mono tracking-widest text-xs uppercase font-semibold block mb-2">
                  Find Our Haven
                </span>
                <h2 className="text-3xl sm:text-5xl font-serif font-bold text-neutral-900 dark:text-white mb-6">
                  Contact & Hours
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                  {/* Address */}
                  <div className="flex items-start space-x-3.5">
                    <div className="p-2.5 bg-white dark:bg-neutral-850 rounded-xl text-gold-500 border border-neutral-100 dark:border-neutral-800 shadow-sm">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-neutral-900 dark:text-neutral-200">Address</h4>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light mt-1 leading-normal">
                        108 Gold Coast Ave,<br />
                        Taste Haven Square,<br />
                        San Francisco, CA 94103
                      </p>
                    </div>
                  </div>

                  {/* Get in touch */}
                  <div className="flex items-start space-x-3.5">
                    <div className="p-2.5 bg-white dark:bg-neutral-850 rounded-xl text-gold-500 border border-neutral-100 dark:border-neutral-800 shadow-sm">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-neutral-900 dark:text-neutral-200">Concierge</h4>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light mt-1 font-mono leading-normal">
                        Ph: +1 (415) 555-8822<br />
                        concierge@tastehaven.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Operating Hours Cards */}
              <div className="p-6 bg-white dark:bg-neutral-850 border border-neutral-150 dark:border-neutral-800 rounded-2xl shadow-sm">
                <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 mb-4 block flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-gold-500" />
                  <span>Serving Schedule</span>
                </span>
                <div className="space-y-2 text-sm font-sans">
                  {hours.map((h, i) => (
                    <div key={i} className="flex justify-between border-b border-neutral-100 dark:border-neutral-800/40 pb-2 last:border-none last:pb-0">
                      <span className="text-neutral-400 text-xs sm:text-sm font-light">{h.days}</span>
                      <span className="font-mono font-medium text-neutral-800 dark:text-neutral-100 text-xs sm:text-sm">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Google Maps Embed / Styled vector placeholder (Right Panel) */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden shadow-xl border border-neutral-150 dark:border-neutral-850">
              {/* Elegant dark/light vector maps design */}
              <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-900 flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-500/35 flex items-center justify-center text-gold-500 mb-4 animate-pulse">
                  <MapPin className="h-8 w-8 fill-current text-gold-500" />
                </div>
                <h4 className="font-serif font-bold text-lg text-neutral-900 dark:text-white mb-1">Gourmet Coordinates</h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm mb-6 leading-relaxed">
                  Our private VIP estate is nested securely inside the Gold Coast dining district, close to parking bays & chauffeur loops.
                </p>
                <div className="flex gap-2.5">
                  <a
                    id="maps-glink"
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-semibold text-xs rounded-xl hover:bg-gold-500 dark:hover:bg-gold-500 hover:text-neutral-950 transition-all flex items-center gap-1.5"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer id="footer" className="bg-neutral-950 text-neutral-400 py-16 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Taste Haven Brand */}
            <div className="space-y-4">
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                Taste <span className="text-gold-500">Haven</span>
              </span>
              <p className="text-xs font-light leading-relaxed text-neutral-500">
                A sanctuary for refined palettes. Serving michelin-grade gastronomic arts meticulously constructed from verified local organic farms.
              </p>
              {/* Social links */}
              <div className="flex items-center space-x-3 pt-2">
                <a href="#footer" className="p-2 bg-neutral-900 hover:bg-gold-500 hover:text-neutral-950 rounded-lg text-neutral-400 transition-all">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href="#footer" className="p-2 bg-neutral-900 hover:bg-gold-500 hover:text-neutral-950 rounded-lg text-neutral-400 transition-all">
                  <Facebook className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-white mb-4">Navigations</h4>
              <ul className="text-xs space-y-2.5 font-light">
                {["Home", "About", "Menu", "AI Culinary Studio", "Book Table"].map(link => (
                  <li key={link}>
                    <button
                      id={`footer-nav-${link.toLowerCase().replace(/\s/g, "-")}`}
                      onClick={() => onNavClick(link.toLowerCase() === "home" ? "home" : link.toLowerCase() === "about" ? "about" : link.toLowerCase() === "menu" ? "menu" : link.toLowerCase() === "book table" ? "book" : "ai-studio")}
                      className="hover:text-gold-500 transition-colors focus:outline-none"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Accreditations */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-white mb-4">Certifications</h4>
              <ul className="text-xs space-y-2.5 font-light text-neutral-500 leading-normal">
                <li>● Certified 100% Organic Estates Sourced</li>
                <li>● Wild Ocean Caught Seafood Certified</li>
                <li>● Grass-Fed Aged Prime Steer Meats</li>
                <li>● Biodynamic Fine Wine Cellars</li>
              </ul>
            </div>

            {/* Newsletter Subscription */}
            <div className="space-y-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-white mb-1">Newsletter</h4>
              <p className="text-[11px] font-light leading-relaxed text-neutral-500">
                Subscribe for exclusive culinary announcements, chef recipes, and an instant 10% coupon reward.
              </p>
              
              <AnimatePresence mode="wait">
                {!subscribed ? (
                  <motion.form
                    key="newsletter-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleNewsletterSubmit}
                    className="flex"
                  >
                    <input
                      id="footer-news-email"
                      type="email"
                      required
                      placeholder="concierge@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-grow px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-l-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-gold-500"
                    />
                    <button
                      id="footer-news-btn"
                      type="submit"
                      className="px-3.5 bg-gold-500 hover:bg-gold-600 text-neutral-950 font-semibold rounded-r-xl transition-all"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="newsletter-subscribed"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-3 bg-gold-500/10 border border-gold-500/20 rounded-xl flex items-start gap-2 text-xs text-gold-300"
                  >
                    <CheckCircle className="h-4 w-4 text-gold-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold block font-mono">CODE: HAVEN10</span>
                      <span>Enjoy 10% off your next reservation tableside.</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light text-neutral-600">
            <p>© 2026 Taste Haven Restaurant. Crafted with Michelin Sincerity. All rights reserved.</p>
            <p>Administered under Google AI Studio Build system.</p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP CHAT MODULE */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
        <AnimatePresence>
          {whatsappChatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.9 }}
              className="w-80 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 rounded-2xl shadow-2xl overflow-hidden mb-4 mr-1 text-left"
            >
              {/* Header */}
              <div className="p-4 bg-green-600 text-white flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center text-white">
                    <MessageCircle className="h-5 w-5 fill-current" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm">Taste Haven Support</h4>
                    <span className="text-[10px] font-mono text-green-100 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-300 animate-ping"></span>
                      <span>Typically replies instantly</span>
                    </span>
                  </div>
                </div>
                <button
                  id="wa-close-btn"
                  onClick={() => setWhatsappChatOpen(false)}
                  className="text-white hover:text-green-200 focus:outline-none"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Chat bubble body */}
              <div className="p-4 bg-neutral-50 dark:bg-neutral-950/40 text-xs text-neutral-600 dark:text-neutral-300 font-light space-y-3 max-h-48 overflow-y-auto">
                <div className="p-2.5 bg-white dark:bg-neutral-850 rounded-xl shadow-xs leading-relaxed">
                  Welcome to the Taste Haven concierge! 🛎️
                  <br /><br />
                  How can we assist you today? Ask about dinner reservations, corporate event proposals, or our custom AI plate designer!
                </div>
              </div>

              {/* Action */}
              <div className="p-3 border-t border-neutral-100 dark:border-neutral-850 flex bg-white dark:bg-neutral-900">
                <a
                  id="wa-chat-link"
                  href="https://wa.me/14155558822"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2 bg-green-600 hover:bg-green-700 text-white font-semibold text-xs text-center rounded-lg shadow-sm flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Start WhatsApp Conversation</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          id="wa-trigger-btn"
          onClick={() => setWhatsappChatOpen(!whatsappChatOpen)}
          className="p-3.5 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-2xl hover:scale-105 transition-all focus:outline-none flex items-center justify-center"
          aria-label="Contact concierge on WhatsApp"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      </div>

      {/* AUTOMATIC NEWSLETTER DISCOUNT POPUP */}
      <AnimatePresence>
        {showPopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-lg bg-neutral-950 text-white p-6 sm:p-10 rounded-2xl border border-neutral-850 shadow-2xl overflow-hidden text-center"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-gold-600/5 rounded-full blur-[80px] pointer-events-none"></div>

              {/* Close btn */}
              <button
                id="popup-close-btn"
                onClick={handleClosePopup}
                className="absolute top-4 right-4 p-1.5 bg-neutral-900 border border-neutral-850 rounded-lg hover:border-gold-500/45 text-neutral-400 hover:text-white transition-all focus:outline-none"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="p-3 bg-gold-500/10 text-gold-500 rounded-full inline-block mb-4">
                <Sparkles className="h-8 w-8" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2 leading-tight">
                Complementary Gold Elixir Cocktail
              </h3>
              <p className="text-xs text-neutral-400 font-light max-w-sm mx-auto mb-6 leading-relaxed">
                Unlock a complementary signature Gold Elixir drink on your very first visits! Subscribe to our newsletter to instantly receive your dining coupon.
              </p>

              <AnimatePresence mode="wait">
                {!popupSubscribed ? (
                  <motion.form
                    key="popup-form"
                    onSubmit={handlePopupSubmit}
                    className="space-y-3"
                  >
                    <input
                      id="popup-news-email"
                      type="email"
                      required
                      placeholder="concierge@example.com"
                      value={popupEmail}
                      onChange={(e) => setPopupEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-neutral-900 border border-neutral-850 rounded-xl text-xs sm:text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-gold-500 text-center"
                    />
                    <button
                      id="popup-news-btn"
                      type="submit"
                      className="w-full py-3 bg-gold-500 hover:bg-gold-600 text-neutral-950 font-bold text-xs sm:text-sm rounded-xl transition-all cursor-pointer"
                    >
                      Receive Dining Coupon Now
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="popup-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 bg-gold-500/10 border border-gold-500/20 rounded-xl text-gold-300 space-y-1.5"
                  >
                    <CheckCircle className="h-5 w-5 text-gold-500 mx-auto" />
                    <span className="font-mono font-bold block uppercase text-sm tracking-wider">COUPON: ELIXIRGOLD</span>
                    <p className="text-[11px] font-light leading-normal">
                      Present this coupon code to your tableside host to redeem your complementary signature drink.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
