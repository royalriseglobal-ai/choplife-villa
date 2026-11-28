"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Users, Clock, MessageCircle, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { RESTAURANT_INFO } from "@/data/menu";

export default function BookingModal() {
  const { isBookingOpen, setIsBookingOpen } = useCart();
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("4 Guests");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("7:30 PM");
  const [seating, setSeating] = useState("Indoor Cultural Lounge");

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Hello *Choplife Villa*! 🎉 I'd like to reserve a table:`,
      ``,
      `*Name:* ${name || "Guest"}`,
      `*Party Size:* ${guests}`,
      `*Date:* ${date || "Today / Tonight"}`,
      `*Time:* ${time}`,
      `*Preferred Spot:* ${seating}`,
    ].join("\n");

    const url = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setIsBookingOpen(false);
  };

  return (
    <AnimatePresence>
      {isBookingOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsBookingOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              className="w-full max-w-lg rounded-3xl bg-espresso-light border border-gold/25 p-6 sm:p-8 shadow-2xl pointer-events-auto relative"
            >
              <button
                onClick={() => setIsBookingOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-cream-muted hover:text-cream hover:bg-espresso-card transition-colors cursor-pointer"
                aria-label="Close reservation modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-gold font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>VIP & Group Hangouts</span>
              </div>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-cream">
                Reserve Your Table
              </h2>
              <p className="mt-1.5 text-sm text-cream-muted">
                Planning an evening chill, birthday toast, or group dinner in
                Onikolobo? Lock in your spot ahead of time.
              </p>

              <form onSubmit={handleReserve} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-cream-muted mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Adewale Johnson"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-espresso border border-gold/15 text-sm text-cream placeholder:text-cream-muted/50 focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-cream-muted mb-1.5 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-gold" />
                      Party Size
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-espresso border border-gold/15 text-sm text-cream focus:outline-none focus:border-gold"
                    >
                      <option>2 Guests</option>
                      <option>4 Guests</option>
                      <option>6 Guests</option>
                      <option>8+ Group Hangout</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cream-muted mb-1.5 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      Time
                    </label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-espresso border border-gold/15 text-sm text-cream focus:outline-none focus:border-gold"
                    >
                      <option>2:00 PM</option>
                      <option>5:00 PM</option>
                      <option>7:30 PM</option>
                      <option>9:00 PM</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-cream-muted mb-1.5 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gold" />
                      Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-espresso border border-gold/15 text-sm text-cream focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cream-muted mb-1.5">
                      Seating Preference
                    </label>
                    <select
                      value={seating}
                      onChange={(e) => setSeating(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-espresso border border-gold/15 text-sm text-cream focus:outline-none focus:border-gold"
                    >
                      <option>Indoor Cultural Lounge</option>
                      <option>Open-Air Breeze Spot</option>
                      <option>VIP Corner Booth</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-3.5 px-5 rounded-xl bg-gold hover:bg-gold-soft text-espresso font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-gold/15 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Confirm Reservation on WhatsApp
                </button>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}