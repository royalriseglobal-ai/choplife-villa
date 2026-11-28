"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Plus, Check, Clock, Sparkles } from "lucide-react";
import {
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
  SpiceLevel,
} from "@/data/menu";
import { useCart } from "@/context/CartContext";

const CATEGORIES: MenuCategory[] = [
  "All",
  "Local Classics",
  "Pepper Soup",
  "Grills & Small Chops",
  "Drinks & Palm Wine",
];

const SPICE_OPTIONS: SpiceLevel[] = ["Mild", "Medium", "Choplife Hot 🔥"];

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const { addToCart, setIsCartOpen } = useCart();
  const [selectedSpice, setSelectedSpice] = useState<SpiceLevel>("Medium");
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addToCart(item, item.customizableSpice ? selectedSpice : undefined);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const formatNaira = (amount: number) =>
    `₦${amount.toLocaleString("en-NG")}`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      className="group rounded-3xl bg-espresso-card border border-gold/15 hover:border-gold/45 overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-lg shadow-black/30 hover:shadow-xl hover:shadow-gold/5"
    >
      <div>
        {/* Image Header */}
        <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-espresso-light">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso-card via-transparent to-black/25" />

          {/* Top Badges */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            {item.yorubaTag && (
              <span className="px-3 py-1 rounded-full bg-espresso/85 backdrop-blur-md border border-gold/25 text-gold text-xs font-medium italic">
                {item.yorubaTag}
              </span>
            )}
            {item.featured && (
              <span className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-terracotta text-cream text-[11px] font-bold uppercase tracking-wider shadow">
                <Sparkles className="w-3 h-3" />
                Popular
              </span>
            )}
          </div>

          {/* Prep Time Pill */}
          <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-espresso/80 backdrop-blur-sm text-cream-muted text-xs">
            <Clock className="w-3 h-3 text-gold" />
            <span>{item.prepTime}</span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-serif text-xl font-bold text-cream group-hover:text-gold transition-colors leading-snug">
              {item.name}
            </h3>
            <span className="font-serif text-lg sm:text-xl font-bold text-gold shrink-0">
              {formatNaira(item.price)}
            </span>
          </div>

          <p className="mt-2.5 text-sm text-cream-muted leading-relaxed">
            {item.description}
          </p>

          {/* Spice Level Selector for Spicy Dishes */}
          {item.customizableSpice && (
            <div className="mt-4 pt-4 border-t border-gold/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-cream-muted flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-terracotta" />
                  Select Spice Level
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 bg-espresso p-1 rounded-xl border border-gold/10">
                {SPICE_OPTIONS.map((level) => {
                  const active = selectedSpice === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setSelectedSpice(level)}
                      className={`py-1.5 px-2 rounded-lg text-[11px] sm:text-xs font-semibold transition-all cursor-pointer truncate ${
                        active
                          ? "bg-terracotta text-cream shadow"
                          : "text-cream-muted hover:text-cream"
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 flex items-center gap-2.5">
        <motion.button
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={handleAdd}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
            justAdded
              ? "bg-emerald-600 text-white"
              : "bg-gold hover:bg-gold-soft text-espresso shadow-md shadow-gold/10"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-4 h-4" />
              Added to Bag
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              Add to Order
            </>
          )}
        </motion.button>

        {justAdded && (
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="py-3 px-3.5 rounded-xl bg-espresso border border-gold/30 text-gold hover:bg-espresso-light text-xs font-semibold transition-colors cursor-pointer"
          >
            View Bag
          </button>
        )}
      </div>
    </motion.div>
  );
}

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");

  const filteredItems =
    activeCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 sm:py-28 bg-espresso relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.25em] text-gold font-semibold"
          >
            Culinary Craft
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-cream"
          >
            Signature <span className="text-terracotta">Menu</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="mt-3 text-cream-muted text-sm sm:text-base"
          >
            Prepared fresh to order for dine-in relaxation or quick takeaway in
            Onikolobo. Customize your pepper level before adding to your order.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-3 mb-10 no-scrollbar">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-terracotta text-cream shadow-lg shadow-terracotta/25"
                    : "bg-espresso-card text-cream-muted hover:text-cream border border-gold/15 hover:border-gold/35"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {filteredItems.map((item, idx) => (
              <MenuCard key={item.id} item={item} index={idx} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}