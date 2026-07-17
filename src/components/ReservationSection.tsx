import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Users, Clock, Mail, Phone, User, MessageSquare, Sparkles, Loader2, HelpCircle, CheckCircle, ArrowRight } from "lucide-react";
import { Reservation, EventPlanResponse } from "../types";

export default function ReservationSection() {
  // Booking Form State
  const [booking, setBooking] = useState<Reservation>({
    name: "",
    email: "",
    phone: "",
    guests: 2,
    date: "",
    time: "",
    specialRequests: ""
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Reservation, string>>>({});
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Banquet Planner State
  const [eventType, setEventType] = useState("Corporate Dinner Gala");
  const [eventGuests, setEventGuests] = useState(30);
  const [eventDiet, setEventDiet] = useState("");
  const [budgetTier, setBudgetTier] = useState("Premium Savor");
  const [loadingEvent, setLoadingEvent] = useState(false);
  const [eventPlan, setEventPlan] = useState<EventPlanResponse | null>(null);
  const [eventError, setEventError] = useState<string | null>(null);

  // JS Validation
  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof Reservation, string>> = {};
    if (!booking.name.trim()) newErrors.name = "Full name is required";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!booking.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(booking.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    const phoneRegex = /^\+?[0-9\s-]{7,15}$/;
    if (!booking.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(booking.phone)) {
      newErrors.phone = "Invalid phone number format";
    }

    if (!booking.date) newErrors.date = "Reservation date is required";
    if (!booking.time) newErrors.time = "Reservation time is required";
    if (booking.guests < 1 || booking.guests > 20) newErrors.guests = "Select between 1 and 20 guests";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setBookingSuccess(true);
    }
  };

  const handleResetBooking = () => {
    setBooking({
      name: "",
      email: "",
      phone: "",
      guests: 2,
      date: "",
      time: "",
      specialRequests: ""
    });
    setErrors({});
    setBookingSuccess(false);
  };

  // Banquet API Query
  const handlePlanEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingEvent(true);
    setEventError(null);
    setEventPlan(null);

    try {
      const res = await fetch("/api/gemini/plan-dinner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType,
          guests: eventGuests,
          dietPreferences: eventDiet,
          budgetTier
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.details || errData.error || "Event service failed.");
      }

      const data = await res.json();
      setEventPlan(data);
    } catch (err: any) {
      console.error(err);
      setEventError(err.message || "An error occurred compiling your banquet menu.");
    } finally {
      setLoadingEvent(false);
    }
  };

  return (
    <section id="book" className="py-24 bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Reservation Suite Tab Options */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Reservation Booking Form (Left Panel) */}
          <div className="lg:col-span-6 bg-neutral-50 dark:bg-neutral-900/40 p-6 sm:p-10 rounded-2xl border border-neutral-100 dark:border-neutral-900/60 shadow-lg relative">
            <div className="absolute top-6 right-6 p-2.5 bg-gold-500/10 text-gold-600 dark:text-gold-400 rounded-xl">
              <Calendar className="h-6 w-6" />
            </div>

            <span className="text-gold-600 dark:text-gold-400 font-mono tracking-widest text-xs uppercase font-semibold block mb-2">
              Secure a Table
            </span>
            <h3 className="text-2xl sm:text-4xl font-serif font-bold text-neutral-900 dark:text-white mb-6">
              Reservations
            </h3>

            <AnimatePresence mode="wait">
              {!bookingSuccess ? (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleBookingSubmit}
                  className="space-y-5"
                >
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-neutral-400" />
                      <input
                        id="book-input-name"
                        type="text"
                        placeholder="Amara Sinclair"
                        value={booking.name}
                        onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                        className={`w-full pl-11 pr-4 py-2.5 bg-white dark:bg-neutral-850 border rounded-xl text-sm placeholder-neutral-400 focus:outline-none focus:border-gold-500 text-neutral-800 dark:text-white ${
                          errors.name ? "border-red-500" : "border-neutral-200 dark:border-neutral-750"
                        }`}
                      />
                    </div>
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-neutral-400" />
                        <input
                          id="book-input-email"
                          type="email"
                          placeholder="amara@example.com"
                          value={booking.email}
                          onChange={(e) => setBooking({ ...booking, email: e.target.value })}
                          className={`w-full pl-11 pr-4 py-2.5 bg-white dark:bg-neutral-850 border rounded-xl text-sm placeholder-neutral-400 focus:outline-none focus:border-gold-500 text-neutral-800 dark:text-white ${
                            errors.email ? "border-red-500" : "border-neutral-200 dark:border-neutral-750"
                          }`}
                        />
                      </div>
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">Phone</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-neutral-400" />
                        <input
                          id="book-input-phone"
                          type="tel"
                          placeholder="(555) 019-2834"
                          value={booking.phone}
                          onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                          className={`w-full pl-11 pr-4 py-2.5 bg-white dark:bg-neutral-850 border rounded-xl text-sm placeholder-neutral-400 focus:outline-none focus:border-gold-500 text-neutral-800 dark:text-white ${
                            errors.phone ? "border-red-500" : "border-neutral-200 dark:border-neutral-750"
                          }`}
                        />
                      </div>
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Guests, Date & Time Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">Guests</label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                        <select
                          id="book-select-guests"
                          value={booking.guests}
                          onChange={(e) => setBooking({ ...booking, guests: parseInt(e.target.value) })}
                          className="w-full pl-9 pr-3 py-2.5 bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-750 rounded-xl text-sm focus:outline-none focus:border-gold-500 text-neutral-800 dark:text-white"
                        >
                          {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20].map(num => (
                            <option key={num} value={num}>{num} {num === 1 ? "Guest" : "Guests"}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">Date</label>
                      <input
                        id="book-input-date"
                        type="date"
                        value={booking.date}
                        onChange={(e) => setBooking({ ...booking, date: e.target.value })}
                        className={`w-full px-3 py-2 bg-white dark:bg-neutral-850 border rounded-xl text-xs sm:text-sm text-neutral-800 dark:text-white focus:outline-none focus:border-gold-500 ${
                          errors.date ? "border-red-500" : "border-neutral-200 dark:border-neutral-750"
                        }`}
                      />
                      {errors.date && <p className="text-xs text-red-500 mt-0.5">{errors.date}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">Time Slot</label>
                      <select
                        id="book-select-time"
                        value={booking.time}
                        onChange={(e) => setBooking({ ...booking, time: e.target.value })}
                        className={`w-full px-3 py-2.5 bg-white dark:bg-neutral-850 border rounded-xl text-xs sm:text-sm focus:outline-none focus:border-gold-500 text-neutral-800 dark:text-white ${
                          errors.time ? "border-red-500" : "border-neutral-200 dark:border-neutral-750"
                        }`}
                      >
                        <option value="">Select Time</option>
                        {["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"].map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      {errors.time && <p className="text-xs text-red-500 mt-0.5">{errors.time}</p>}
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">Special Requests (Optional)</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3.5 top-3 h-4 w-4 text-neutral-400" />
                      <textarea
                        id="book-input-requests"
                        rows={3}
                        maxLength={200}
                        placeholder="Specify food allergies, anniversary settings, or wheelchair accessibility requirements..."
                        value={booking.specialRequests}
                        onChange={(e) => setBooking({ ...booking, specialRequests: e.target.value })}
                        className="w-full pl-11 pr-4 py-2.5 bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-750 rounded-xl text-sm placeholder-neutral-400 focus:outline-none focus:border-gold-500 text-neutral-800 dark:text-white resize-none"
                      />
                    </div>
                  </div>

                  <button
                    id="book-submit-btn"
                    type="submit"
                    className="w-full py-4 bg-gold-500 hover:bg-gold-600 text-neutral-950 font-semibold rounded-xl shadow-md shadow-gold-500/10 transition-all cursor-pointer"
                  >
                    Confirm Dinner Booking
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-6 bg-white dark:bg-neutral-900 border border-gold-500/20 rounded-2xl shadow-xl text-center"
                >
                  <div className="p-3 bg-green-500 text-white rounded-full inline-block mb-4 animate-bounce">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h4 className="text-xl font-serif font-bold text-neutral-900 dark:text-white mb-2">Table Secured Successfully</h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-6 max-w-sm mx-auto leading-relaxed">
                    Pleasure awaits, {booking.name}! A reservation receipt containing your QR hosting card has been sent to <span className="font-mono text-gold-600 dark:text-gold-400 font-bold">{booking.email}</span>.
                  </p>

                  {/* Summary Ticket */}
                  <div className="bg-neutral-50 dark:bg-neutral-850 p-4 rounded-xl border border-neutral-150 dark:border-neutral-800 text-left mb-6 space-y-2.5 font-sans text-sm">
                    <div className="flex justify-between border-b border-dashed border-neutral-200 dark:border-neutral-850 pb-2">
                      <span className="text-neutral-400">Host/Guest</span>
                      <span className="font-semibold text-neutral-900 dark:text-white">{booking.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Headcount</span>
                      <span className="font-semibold text-neutral-900 dark:text-white">{booking.guests} Guests</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Reservation Date</span>
                      <span className="font-semibold text-neutral-900 dark:text-white">{booking.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Arrival Time</span>
                      <span className="font-semibold text-neutral-900 dark:text-white">{booking.time}</span>
                    </div>
                    {booking.specialRequests && (
                      <div className="pt-2 border-t border-neutral-200 dark:border-neutral-850 text-xs text-neutral-500">
                        <span className="font-semibold block text-[10px] uppercase font-mono tracking-wider">Note:</span>
                        "{booking.specialRequests}"
                      </div>
                    )}
                  </div>

                  <button
                    id="book-reset-btn"
                    onClick={handleResetBooking}
                    className="px-6 py-2.5 bg-neutral-900 dark:bg-neutral-800 hover:bg-gold-500 hover:text-neutral-950 text-white rounded-lg text-xs font-semibold transition-all cursor-pointer"
                  >
                    Book Another Table
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* AI Event Coordinator / Banquet Suite (Right Panel) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="bg-neutral-900 text-white p-6 sm:p-10 rounded-2xl border border-neutral-850 shadow-2xl relative flex flex-col h-full justify-between">
              <div>
                <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-[10px] uppercase tracking-widest font-mono font-medium mb-3">
                  <Sparkles className="h-3 w-3" />
                  <span>Gemini Event Planner</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-3">
                  Bespoke Banquet suite
                </h3>
                <p className="text-xs text-neutral-400 font-light leading-relaxed mb-6">
                  Planning a corporate banquet, milestone birthday, or private rehearsal dinner? Leverage our AI Gastronomy coordinator to craft custom menus and atmosphere layouts.
                </p>

                {/* Form Inputs */}
                <form onSubmit={handlePlanEvent} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Occasion Type</label>
                      <input
                        id="event-input-type"
                        type="text"
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="w-full px-3 py-2 bg-neutral-850 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-gold-500"
                        placeholder="e.g., Birthday Party"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Est. Guests</label>
                      <input
                        id="event-input-guests"
                        type="number"
                        min={10}
                        max={300}
                        value={eventGuests}
                        onChange={(e) => setEventGuests(parseInt(e.target.value) || 10)}
                        className="w-full px-3 py-2 bg-neutral-850 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-gold-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Dietary Focus</label>
                      <input
                        id="event-input-diet"
                        type="text"
                        value={eventDiet}
                        onChange={(e) => setEventDiet(e.target.value)}
                        className="w-full px-3 py-2 bg-neutral-850 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-gold-500"
                        placeholder="e.g., Gluten-Free, Vegan options"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Budget Tier</label>
                      <select
                        id="event-select-budget"
                        value={budgetTier}
                        onChange={(e) => setBudgetTier(e.target.value)}
                        className="w-full px-3 py-2 bg-neutral-850 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-gold-500"
                      >
                        <option value="Standard Premium">Standard Premium ($65+/guest)</option>
                        <option value="Luxurious Savor">Luxurious Savor ($120+/guest)</option>
                        <option value="Imperial Gastronomy">Imperial Gastronomy ($250+/guest)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    id="event-plan-btn"
                    type="submit"
                    disabled={loadingEvent}
                    className="w-full py-3 bg-neutral-800 hover:bg-gold-500 hover:text-neutral-950 text-gold-400 text-xs font-semibold rounded-xl border border-neutral-750 hover:border-gold-500 transition-all cursor-pointer flex items-center justify-center gap-2 focus:outline-none"
                  >
                    {loadingEvent ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Compiling Event Menus...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 text-gold-400" />
                        <span>Consult AI Event Coordinator</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Event output feedback block */}
              <div className="mt-6 flex-grow">
                {eventError && (
                  <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-xl text-red-200 text-xs">
                    {eventError}
                  </div>
                )}

                <AnimatePresence mode="wait">
                  {eventPlan ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-5 bg-neutral-950 rounded-xl border border-neutral-850 mt-4 text-left space-y-4"
                    >
                      <div>
                        <span className="text-[9px] uppercase font-mono text-gold-500 tracking-wider">Custom Proposal Package</span>
                        <h4 className="text-lg font-serif font-bold text-white">{eventPlan.packageName}</h4>
                      </div>

                      {/* 4 course list */}
                      <div className="space-y-2 border-t border-b border-neutral-850 py-3 text-xs font-sans">
                        <div className="flex flex-col"><span className="text-[9px] uppercase font-mono text-neutral-500">I. Amuse-Bouche</span> <span className="text-neutral-200 font-light">{eventPlan.fourCourseMenu.amuseBouche}</span></div>
                        <div className="flex flex-col"><span className="text-[9px] uppercase font-mono text-neutral-500">II. Starter</span> <span className="text-neutral-200 font-light">{eventPlan.fourCourseMenu.starter}</span></div>
                        <div className="flex flex-col"><span className="text-[9px] uppercase font-mono text-neutral-500">III. Entrée</span> <span className="text-neutral-200 font-light">{eventPlan.fourCourseMenu.entree}</span></div>
                        <div className="flex flex-col"><span className="text-[9px] uppercase font-mono text-neutral-500">IV. Dessert</span> <span className="text-neutral-200 font-light">{eventPlan.fourCourseMenu.dessert}</span></div>
                      </div>

                      {/* Decors & Flight */}
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <span className="text-[9px] uppercase font-mono text-neutral-500 block">Wine/Bev Pairing</span>
                          <span className="text-gold-400 font-light leading-tight">{eventPlan.beverageFlight}</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase font-mono text-neutral-500 block">Ambiance theme</span>
                          <span className="text-neutral-300 font-light leading-tight">{eventPlan.stylingAmbiance.decor} - {eventPlan.stylingAmbiance.music}</span>
                        </div>
                      </div>

                      {/* Pricing */}
                      <div className="bg-neutral-900 p-3 rounded-lg flex justify-between items-center text-xs">
                        <div>
                          <span className="text-[9px] uppercase font-mono text-neutral-500 block">Total Est. Cost</span>
                          <span className="text-sm font-bold text-gold-400">${eventPlan.costBreakdown.estimatedTotal.toLocaleString()}</span>
                        </div>
                        <span className="text-[9px] text-neutral-500 font-mono text-right">(${eventPlan.costBreakdown.perGuestCost}/guest + venue)</span>
                      </div>
                    </motion.div>
                  ) : !loadingEvent ? (
                    <div className="h-32 rounded-xl border border-dashed border-neutral-800 bg-neutral-950/20 flex flex-col items-center justify-center text-center p-4 mt-4">
                      <p className="text-[10px] font-mono text-neutral-500">No Proposal Compiled Yet</p>
                    </div>
                  ) : null}
                </AnimatePresence>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
