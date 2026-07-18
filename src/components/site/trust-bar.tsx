"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  Umbrella,
  BadgeCheck,
  RotateCcw,
  Server,
} from "lucide-react";
import { trustFeatures } from "@/lib/data";

const iconMap = {
  "shield-check": ShieldCheck,
  lock: Lock,
  umbrella: Umbrella,
  "badge-check": BadgeCheck,
  "rotate-ccw": RotateCcw,
  server: Server,
} as const;

export function TrustBar() {
  return (
    <section className="py-12 lg:py-16 border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
          {trustFeatures.map((feature, i) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group rounded-2xl p-4 lg:p-5 border border-border bg-background/50 hover:bg-background hover:shadow-premium transition-all"
              >
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-royal/10 to-emerald-accent/10 grid place-items-center mb-3 group-hover:scale-110 transition-transform">
                  <Icon className="h-5 w-5 text-royal" strokeWidth={2} />
                </div>
                <div className="font-heading font-semibold text-sm">
                  {feature.title}
                </div>
                <div className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {feature.desc}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
