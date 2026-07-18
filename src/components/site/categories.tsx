"use client";

import { motion } from "framer-motion";
import {
  Shirt,
  Footprints,
  Briefcase,
  Watch,
  Flame,
  Crown,
  Sparkles,
  Gem,
  ArrowRight,
} from "lucide-react";
import { categories } from "@/lib/data";
import Image from "next/image";
import { cn } from "@/lib/utils";

const iconMap = {
  shirt: Shirt,
  dress: Shirt,
  footprints: Footprints,
  briefcase: Briefcase,
  watch: Watch,
  fire: Flame,
  crown: Crown,
  sparkles: Sparkles,
  gem: Gem,
} as const;

export function Categories() {
  return (
    <section id="categories" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal/10 text-royal text-xs font-semibold mb-3">
              <Sparkles className="h-3.5 w-3.5" /> Browse by category
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-balance">
              Every category, every vibe.
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl">
              From authenticated luxury to everyday streetwear — explore 50,000+
              curated pieces across 10 categories.
            </p>
          </div>
          <a
            href="#products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-royal hover:underline"
          >
            View all categories <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon as keyof typeof iconMap] || Sparkles;
            return (
              <motion.a
                key={cat.name}
                href="#products"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                whileHover={{ y: -6 }}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-border bg-card hover:shadow-premium-lg transition-all aspect-[4/5] flex flex-col justify-end p-4"
                )}
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 20vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="relative z-10 text-white">
                  <div className="h-9 w-9 rounded-lg glass grid place-items-center mb-2">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="font-heading font-semibold text-sm leading-tight">
                    {cat.name}
                  </div>
                  <div className="text-[11px] text-white/70 mt-0.5">
                    {cat.count.toLocaleString()} items
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
