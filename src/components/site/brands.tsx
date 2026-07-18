"use client";

import { brands } from "@/lib/data";
import { motion } from "framer-motion";

export function Brands() {
  // Duplicate for seamless marquee
  const marqueeBrands = [...brands, ...brands];

  return (
    <section id="brands" className="py-16 lg:py-20 bg-card border-y border-border overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/5 text-xs font-semibold mb-3">
            Trusted premium brands
          </div>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl">
            The brands you love, authenticated.
          </h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-xl mx-auto">
            We partner with verified sellers and brand experts to bring you
            authentic pieces from 200+ leading labels.
          </p>
        </div>
      </div>

      <div className="relative">
        {/* Gradient fade edges */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-card to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-card to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-marquee">
          {marqueeBrands.map((brand, i) => (
            <motion.div
              key={`${brand.name}-${i}`}
              whileHover={{ scale: 1.05 }}
              className="group flex items-center gap-3 mx-3 px-6 py-4 rounded-2xl border border-border bg-background hover:bg-foreground/[0.03] cursor-pointer transition-colors min-w-[200px]"
            >
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-royal/15 to-emerald-accent/15 grid place-items-center font-heading font-bold text-foreground">
                {brand.logo}
              </div>
              <div>
                <div className="font-heading font-semibold text-sm">
                  {brand.name}
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
                  Authenticated
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
