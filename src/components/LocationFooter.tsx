"use client";

import React from "react";
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  Flame,
  ShoppingBag,
} from "lucide-react";
import { RESTAURANT_INFO } from "@/data/menu";
import { useCart } from "@/context/CartContext";

export default function LocationFooter() {
  const { setIsCartOpen, totalItems } = useCart();

  return (
    <>
      <footer
        id="location"
        className="bg-espresso-light border-t border-gold/15 pt-20 pb-24 md:pb-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center pb-14 border-b border-gold/10">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
                  Find Us in Abeokuta
                </span>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-cream">
                  Pull Up to <span className="text-terracotta">Choplife Villa</span>
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-espresso-card border border-gold/20 flex items-center justify-center text-terracotta shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-cream">Address</p>
                    <p className="text-cream-muted mt-0.5">
                      {RESTAURANT_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-espresso-card border border-gold/20 flex items-center justify-center text-gold shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-cream">
                      Direct Kitchen & Table Line
                    </p>
                    <a
                      href={`tel:${RESTAURANT_INFO.phoneDisplay.replace(/\s+/g, "")}`}
                      className="text-cream-muted hover:text-gold transition-colors mt-0.5 inline-block font-medium"
                    >
                      {RESTAURANT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-espresso-card border border-gold/20 flex items-center justify-center text-emerald-400 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-cream">Opening Hours</p>
                    <p className="text-cream-muted mt-0.5">
                      {RESTAURANT_INFO.hours} · Dine-in & Takeaway
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={RESTAURANT_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-terracotta hover:bg-terracotta-hover text-cream text-sm font-semibold transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  Get Google Directions
                </a>
                <a
                  href={`tel:${RESTAURANT_INFO.phoneDisplay.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-espresso-card hover:bg-espresso border border-gold/30 text-gold text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call {RESTAURANT_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl overflow-hidden border border-gold/20 shadow-2xl h-72 sm:h-96 bg-espresso-card">
                <iframe
                  title="Choplife Villa Onikolobo Abeokuta Map"
                  src={RESTAURANT_INFO.mapsEmbedUrl}
                  className="w-full h-full border-0 grayscale-[25%] contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-muted">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-gold" />
              <span className="font-serif font-bold text-cream text-sm">
                Choplife Villa
              </span>
              <span>· Onikolobo, Abeokuta, Ogun State</span>
            </div>
            <p>
              © {new Date().getFullYear()} Choplife Villa. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Quick-Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-espresso/95 backdrop-blur-md border-t border-gold/20 px-3 py-2.5 grid grid-cols-3 gap-2">
        <a
          href={`tel:${RESTAURANT_INFO.phoneDisplay.replace(/\s+/g, "")}`}
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-espresso-card border border-gold/20 text-cream text-xs font-semibold"
        >
          <Phone className="w-3.5 h-3.5 text-gold" />
          Call
        </a>
        <a
          href={RESTAURANT_INFO.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-espresso-card border border-gold/20 text-cream text-xs font-semibold"
        >
          <Navigation className="w-3.5 h-3.5 text-terracotta" />
          Directions
        </a>
        <button
          onClick={() => setIsCartOpen(true)}
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-terracotta text-cream text-xs font-bold"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Bag {totalItems > 0 ? `(${totalItems})` : ""}
        </button>
      </div>
    </>
  );
}