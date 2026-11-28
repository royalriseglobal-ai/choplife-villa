"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Star,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { RESTAURANT_INFO } from "@/data/menu";

export default function Hero() {
  const { setIsBookingOpen } = useCart();

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden adire-pattern">
      {/* Warm radial glow accents */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-terracotta/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-gold/15 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-espresso-card border border-gold/25 text-gold text-xs sm:text-sm font-medium"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Modern Yoruba Cuisine & Cultural Lounge</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.08] tracking-tight text-cream"
            >
              Taste the Soul of{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-soft to-terracotta">
                Abeokuta
              </span>{" "}
              After Dark.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-cream-muted max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              From leaf-wrapped{" "}
              <strong className="text-cream font-semibold">
                Royal Ofada Rice
              </strong>{" "}
              to bubbling{" "}
              <strong className="text-cream font-semibold">
                Point & Kill Catfish Pepper Soup
              </strong>
              —experience authentic Yoruba hospitality, live evening vibes, and
              unhurried relaxation in Onikolobo.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <a
                href="#menu"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-terracotta hover:bg-terracotta-hover text-cream font-semibold text-base shadow-xl shadow-terracotta/30 transition-all hover:-translate-y-0.5"
              >
                <UtensilsCrossed className="w-4 h-4" />
                Explore Menu & Order
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => setIsBookingOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-espresso-card hover:bg-espresso-light border border-gold/35 text-cream font-semibold text-base transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-gold" />
                Reserve a Table
              </button>
            </motion.div>

            {/* Trust & Location Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-cream-muted"
            >
              <div className="flex items-center gap-1.5">
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < 4 ? "fill-gold text-gold" : "text-gold/40"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-semibold text-cream">
                  {RESTAURANT_INFO.rating}
                </span>
                <span>({RESTAURANT_INFO.reviewCount} Google Reviews)</span>
              </div>

              <span className="hidden sm:inline text-gold/30">•</span>

              <a
                href="#location"
                className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
              >
                <MapPin className="w-4 h-4 text-terracotta" />
                <span>Safari Street, Onikolobo</span>
              </a>
            </motion.div>
          </div>

          {/* Right Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Gold Frame Ring */}
              <div className="absolute -inset-3 rounded-3xl border border-gold/25 rotate-2 pointer-events-none" />

              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-gold/20 shadow-2xl shadow-black/60 bg-espresso-card">
                <Image
                  src="https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=1000&q=85"
                  alt="Choplife Villa Signature Nigerian Feast"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent" />

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-5 inset-x-5 p-4 rounded-2xl bg-espresso/85 backdrop-blur-md border border-gold/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-gold font-semibold">
                        House Specialty
                      </span>
                      <h3 className="font-serif text-lg font-bold text-cream">
                        Ofada Rice & Catfish Pepper Soup
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-terracotta/20 border border-terracotta/40 text-terracotta-hover text-xs font-bold">
                      Dine-In & Takeaway
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Pill Badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="hidden sm:flex items-center gap-3 absolute -left-6 top-10 px-4 py-3 rounded-2xl bg-espresso-card/95 backdrop-blur-md border border-gold/30 shadow-xl"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <div>
                  <p className="text-xs font-bold text-cream">
                    Kitchen Open Today
                  </p>
                  <p className="text-[11px] text-cream-muted">
                    11:00 AM – 11:30 PM
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}