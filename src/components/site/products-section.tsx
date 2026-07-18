"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { products, type Product } from "@/lib/data";
import { ProductCard } from "./product-card";
import { cn } from "@/lib/utils";

const filters = ["All", "New In", "Sneakers", "Luxury", "Streetwear", "Under $100", "Vintage"];

type Props = {
  onView: (p: Product) => void;
};

export function ProductsSection({ onView }: Props) {
  const [active, setActive] = useState("All");

  const filtered = products.filter((p) => {
    if (active === "All") return true;
    if (active === "New In") return p.condition === "New with tags" || p.condition === "Like new";
    if (active === "Sneakers") return p.category === "Sneakers";
    if (active === "Luxury") return p.badge === "Luxury";
    if (active === "Streetwear") return p.category === "Streetwear";
    if (active === "Under $100") return p.salePrice < 100;
    if (active === "Vintage") return p.condition === "Vintage" || p.category === "Vintage";
    return true;
  });

  return (
    <section id="products" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-accent/10 text-emerald-700 text-xs font-semibold mb-3">
              <TrendingUp className="h-3.5 w-3.5" /> Trending drops
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-balance">
              Fresh picks, freshly loved.
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl">
              Curated by our style team and refreshed every 6 hours. Every item
              is inspected, authenticated, and ready to ship.
            </p>
          </div>
          <Button variant="outline" className="rounded-xl self-start md:self-auto">
            <SlidersHorizontal className="h-4 w-4 mr-2" /> Advanced filters
          </Button>
        </div>

        {/* Filter pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-6 -mx-4 px-4">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={cn(
                "shrink-0 px-4 h-9 rounded-full text-sm font-medium transition-all border",
                active === f
                  ? "bg-foreground text-background border-foreground shadow-premium"
                  : "bg-card text-foreground/70 border-border hover:border-foreground/30 hover:text-foreground"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4"
        >
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} onView={onView} priority={i < 4} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No items match this filter.
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <Button size="lg" variant="outline" className="h-12 px-8 rounded-xl">
            Load more drops <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
