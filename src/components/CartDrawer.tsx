"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  Utensils,
  Package,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { RESTAURANT_INFO } from "@/data/menu";

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
  } = useCart();

  const [orderType, setOrderType] = useState<"Dine-in" | "Takeaway">("Takeaway");
  const [customerName, setCustomerName] = useState("");
  const [note, setNote] = useState("");

  const formatNaira = (amount: number) =>
    `₦${amount.toLocaleString("en-NG")}`;

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;

    const itemLines = items
      .map((entry, idx) => {
        const spiceText = entry.spiceLevel ? ` (${entry.spiceLevel})` : "";
        const lineTotal = formatNaira(entry.item.price * entry.quantity);
        return `${idx + 1}. ${entry.quantity}x ${entry.item.name}${spiceText} — ${lineTotal}`;
      })
      .join("\n");

    const message = [
      `Hello *Choplife Villa*! 👋🏾 I'd like to place an order:`,
      ``,
      `*Order Type:* ${orderType}`,
      customerName.trim() ? `*Name:* ${customerName.trim()}` : null,
      ``,
      `*Items:*`,
      itemLines,
      ``,
      `*Estimated Total:* ${formatNaira(subtotal)}`,
      note.trim() ? `*Note:* ${note.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-espresso-light border-l border-gold/20 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-5 border-b border-gold/15 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-gold" />
                <h2 className="font-serif text-xl font-bold text-cream">
                  Your Order Bag
                </h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full text-cream-muted hover:text-cream hover:bg-espresso-card transition-colors cursor-pointer"
                aria-label="Close bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-espresso-card border border-gold/20 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-gold/60" />
                  </div>
                  <p className="font-serif text-xl text-cream font-semibold">
                    Your bag is empty
                  </p>
                  <p className="text-sm text-cream-muted mt-1.5 max-w-xs">
                    Add Royal Ofada Rice, Catfish Pepper Soup, or chilled palm
                    wine from the menu to start your order.
                  </p>
                </div>
              ) : (
                <>
                  {/* Dine-in vs Takeaway Switch */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-cream-muted font-semibold mb-2">
                      How are you enjoying this?
                    </label>
                    <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-espresso border border-gold/15">
                      {(["Takeaway", "Dine-in"] as const).map((type) => {
                        const active = orderType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setOrderType(type)}
                            className={`py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                              active
                                ? "bg-terracotta text-cream shadow"
                                : "text-cream-muted hover:text-cream"
                            }`}
                          >
                            {type === "Takeaway" ? (
                              <Package className="w-3.5 h-3.5" />
                            ) : (
                              <Utensils className="w-3.5 h-3.5" />
                            )}
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cart Item List */}
                  <div className="space-y-3">
                    {items.map((entry) => (
                      <div
                        key={entry.key}
                        className="p-3.5 rounded-2xl bg-espresso-card border border-gold/10 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0 flex-1">
                          <h4 className="font-semibold text-sm text-cream truncate">
                            {entry.item.name}
                          </h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs font-bold text-gold">
                              {formatNaira(entry.item.price * entry.quantity)}
                            </span>
                            {entry.spiceLevel && (
                              <span className="text-[11px] px-2 py-0.5 rounded-full bg-espresso text-cream-muted border border-gold/10">
                                {entry.spiceLevel}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => updateQuantity(entry.key, -1)}
                            className="w-7 h-7 rounded-lg bg-espresso border border-gold/15 flex items-center justify-center text-cream hover:border-gold cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold text-cream">
                            {entry.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(entry.key, 1)}
                            className="w-7 h-7 rounded-lg bg-espresso border border-gold/15 flex items-center justify-center text-cream hover:border-gold cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => removeFromCart(entry.key)}
                            className="ml-1 p-1.5 text-cream-muted hover:text-terracotta transition-colors cursor-pointer"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Optional Customer Details */}
                  <div className="space-y-3 pt-2">
                    <input
                      type="text"
                      placeholder="Your Name (optional)"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-espresso border border-gold/15 text-sm text-cream placeholder:text-cream-muted/60 focus:outline-none focus:border-gold"
                    />
                    <input
                      type="text"
                      placeholder="Extra note (e.g., extra plantain, arrival time)"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-espresso border border-gold/15 text-sm text-cream placeholder:text-cream-muted/60 focus:outline-none focus:border-gold"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Checkout Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-gold/15 bg-espresso space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-cream-muted">Subtotal</span>
                  <span className="font-serif text-xl font-bold text-gold">
                    {formatNaira(subtotal)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleWhatsAppCheckout}
                  className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Order via WhatsApp
                </button>

                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full text-center text-xs text-cream-muted hover:text-cream transition-colors cursor-pointer"
                >
                  Clear Bag
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}