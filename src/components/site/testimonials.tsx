"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { reviews } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/5 text-xs font-semibold mb-3">
            Loved by 180K+ members
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-balance">
            Real stories from the Drip Again community.
          </h2>
          <p className="mt-4 text-muted-foreground">
            From first-time buyers to seasoned resellers — see why people choose
            Drip Again for premium second-hand fashion.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-6 rounded-2xl border border-border bg-card hover:shadow-premium-lg transition-all"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-foreground/5" />
              <div className="flex mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={`h-4 w-4 ${j < r.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`}
                  />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-foreground/90 mb-5">
                "{r.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-royal to-emerald-accent text-white grid place-items-center text-sm font-semibold">
                  {r.name.slice(0, 1)}
                </div>
                <div>
                  <div className="text-sm font-medium">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.location}</div>
                </div>
                <div className="ml-auto text-[10px] text-muted-foreground text-right max-w-[110px] truncate">
                  Bought: <span className="text-foreground font-medium">{r.product}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
