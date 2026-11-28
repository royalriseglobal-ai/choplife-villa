"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Calendar, Menu, X, Flame } from "lucide-react";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { label: "Signature Menu", href: "#menu" },
  { label: "The Vibe", href: "#vibe" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit Us", href: "#location" },
];

export default function Navbar() {
  const { totalItems, setIsCartOpen, setIsBookingOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-espresso/90 backdrop-blur-md border-b border-gold/15 py-3 shadow-xl shadow-black/40"
          : "bg-gradient-to-b from-espresso/90 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta to-gold flex items-center justify-center shadow-lg shadow-terracotta/20 group-hover:scale-105 transition-transform">
            <Flame className="w-5 h-5 text-espresso fill-espresso" />
          </div>
          <div>
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-cream block leading-none">
              Choplife <span className="text-gold">Villa</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-cream-muted">
              Onikolobo · Abeokuta
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-cream-muted hover:text-gold transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            onClick={() => setIsBookingOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-espresso text-sm font-semibold transition-all cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            Book Table
          </button>

          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-terracotta hover:bg-terracotta-hover text-cream text-sm font-semibold shadow-lg shadow-terracotta/25 transition-colors cursor-pointer"
            aria-label="Open order bag"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Order</span>
            <AnimatePresence mode="popLayout">
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  className="ml-0.5 px-1.5 py-0.5 text-xs font-bold rounded-full bg-gold text-espresso leading-none"
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-cream hover:bg-espresso-card transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-espresso-light border-b border-gold/15"
          >
            <div className="px-4 py-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-base font-medium text-cream hover:text-gold transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsBookingOpen(true);
                }}
                className="w-full mt-2 flex items-center justify-center gap-2 py-3 rounded-xl border border-gold/40 text-gold font-semibold"
              >
                <Calendar className="w-4 h-4" />
                Reserve a VIP Table
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}