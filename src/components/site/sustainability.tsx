"use client";

import { motion } from "framer-motion";
import { Leaf, Recycle, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Sustainability() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-emerald-accent/[0.06] via-royal/[0.04] to-transparent border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-accent/15 text-emerald-700 text-xs font-semibold mb-3">
              <Leaf className="h-3.5 w-3.5" /> Sustainable by design
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-balance">
              Every purchase is a vote for the planet.
            </h2>
            <p className="mt-4 text-muted-foreground max-w-lg">
              The fashion industry produces 10% of global carbon emissions.
              Buying pre-owned extends the life of every garment by an average of
              2.2 years — and keeps premium pieces out of landfills.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { value: "42M kg", label: "CO₂ offset" },
                { value: "8.4M", label: "Items re-loved" },
                { value: "100%", label: "Carbon-neutral shipping" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-price text-2xl sm:text-3xl font-bold text-gradient-royal">
                    {s.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            <Button className="mt-8 rounded-xl" size="lg">
              Read our impact report <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: Recycle, title: "Circular fashion", desc: "Every listing extends a garment's lifecycle by ~2.2 years on average." },
              { icon: Leaf, title: "Carbon-neutral", desc: "We offset 100% of shipping emissions through verified climate projects." },
              { icon: Sparkles, title: "Quality first", desc: "Our 4-point inspection ensures only premium pieces reach your door." },
              { icon: ArrowRight, title: "Earn & give back", desc: "Opt to donate 1% of every sale to circular-fashion nonprofits." },
            ].map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="p-5 rounded-2xl bg-card border border-border hover:shadow-premium transition-all"
              >
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-accent/15 to-royal/15 grid place-items-center mb-3">
                  <c.icon className="h-5 w-5 text-emerald-accent" />
                </div>
                <h3 className="font-heading font-semibold text-sm mb-1.5">{c.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
