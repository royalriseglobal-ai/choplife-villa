"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote, Music, Flame, Users } from "lucide-react";
import { CUSTOMER_REVIEWS, RESTAURANT_INFO } from "@/data/menu";

const VIBE_PILLARS = [
  {
    icon: Flame,
    title: "Yoruba Roots, Modern Polish",
    description:
      "A contemporary lounge setting where rich Abeokuta culinary traditions meet laid-back evening hospitality.",
  },
  {
    icon: Music,
    title: "Curated Evening Sound & Energy",
    description:
      "Unwind after work or kick off weekend hangouts with lively rhythm, chilled drinks, and a welcoming crowd.",
  },
  {
    icon: Users,
    title: "Dine-In, Hangouts & Takeaway",
    description:
      "Whether you're catching up with friends at a booth or grabbing hot packs home on Safari Street, we've got you.",
  },
];

export default function VibeAndReviews() {
  return (
    <>
      {/* The Vibe Section */}
      <section
        id="vibe"
        className="py-20 sm:py-28 bg-espresso-light border-y border-gold/10 adire-pattern"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
              The Choplife Experience
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-cream">
              More Than a Meal—It’s a{" "}
              <span className="text-gold">Cultural Hangout</span>
            </h2>
            <p className="mt-4 text-cream-muted text-sm sm:text-base leading-relaxed">
              Guests describe Choplife Villa as a place to experience Yoruba
              cultural warmth with modern entertainment energy right in the
              heart of Onikolobo, Abeokuta.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {VIBE_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-7 rounded-3xl bg-espresso-card/90 backdrop-blur-sm border border-gold/15 hover:border-gold/40 transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl bg-terracotta/15 border border-terracotta/30 flex items-center justify-center text-terracotta-hover mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-cream mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-cream-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 sm:py-28 bg-espresso">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
                Guest Voices
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-cream">
                Loved in <span className="text-terracotta">Abeokuta</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-espresso-card border border-gold/20 self-start md:self-auto">
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < 4 ? "fill-gold text-gold" : "text-gold/35"
                    }`}
                  />
                ))}
              </div>
              <div className="text-sm">
                <span className="font-bold text-cream">
                  {RESTAURANT_INFO.rating} / 5.0
                </span>{" "}
                <span className="text-cream-muted">
                  from {RESTAURANT_INFO.reviewCount} Google reviews
                </span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {CUSTOMER_REVIEWS.map((review, idx) => (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="p-6 sm:p-7 rounded-3xl bg-espresso-card border border-gold/15 flex flex-col justify-between relative"
              >
                <Quote className="w-8 h-8 text-gold/20 mb-4" />
                <p className="text-cream/90 text-sm sm:text-base leading-relaxed italic mb-6">
                  “{review.quote}”
                </p>

                <div className="pt-4 border-t border-gold/10 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-cream text-sm">
                      {review.author}
                    </p>
                    <p className="text-xs text-cream-muted">{review.badge}</p>
                  </div>
                  <div className="flex gap-0.5 text-gold">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-gold text-gold"
                      />
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}