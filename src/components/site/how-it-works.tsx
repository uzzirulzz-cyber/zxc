"use client";

import { motion } from "framer-motion";
import {
  Camera,
  Tag,
  Truck,
  Wallet,
  Search,
  ShieldCheck,
  Package,
  Heart,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const buySteps = [
  {
    icon: Search,
    title: "Discover",
    desc: "Search 50,000+ authenticated pieces with smart filters for brand, size, price, and condition.",
  },
  {
    icon: ShieldCheck,
    title: "Buy with confidence",
    desc: "Every luxury item over $500 is authenticated by our experts. Buyer protection on every order.",
  },
  {
    icon: Package,
    title: "Receive & love",
    desc: "Fast 3-5 day shipping with carbon-neutral delivery. 14-day returns if it's not quite right.",
  },
];

const sellSteps = [
  {
    icon: Camera,
    title: "Snap & list",
    desc: "Take 4+ photos with our guided uploader. AI suggests a competitive price in seconds.",
  },
  {
    icon: Tag,
    title: "Sell smarter",
    desc: "Reach 180K+ buyers. Promote with boosts, set offers, and manage inventory from one dashboard.",
  },
  {
    icon: Truck,
    title: "Ship free",
    desc: "Print a prepaid label, drop off, and track until delivery. We handle the heavy lifting.",
  },
  {
    icon: Wallet,
    title: "Get paid fast",
    desc: "Funds hit your wallet the moment the buyer confirms delivery. Withdraw to bank in 1 tap.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-20 lg:py-28 bg-card border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/5 text-xs font-semibold mb-3">
            How Drip Again works
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-balance">
            Buying and selling, beautifully simple.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Whether you're refreshing your wardrobe or passing on a loved piece,
            we make premium resale effortless.
          </p>
        </div>

        {/* Buy flow */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-9 w-9 rounded-xl bg-royal text-white grid place-items-center font-heading font-bold">
              1
            </div>
            <h3 className="font-heading font-bold text-xl">Buying on Drip Again</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
            {buySteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative p-6 rounded-2xl bg-background border border-border hover:shadow-premium transition-all"
              >
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-royal/15 to-royal/5 grid place-items-center mb-4">
                  <step.icon className="h-6 w-6 text-royal" strokeWidth={2} />
                </div>
                <h4 className="font-heading font-semibold text-lg mb-2">{step.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
                {i < buySteps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/40" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sell flow */}
        <div id="sell">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-9 w-9 rounded-xl bg-emerald-accent text-white grid place-items-center font-heading font-bold">
              2
            </div>
            <h3 className="font-heading font-bold text-xl">Selling on Drip Again</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {sellSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative p-6 rounded-2xl bg-gradient-to-br from-emerald-accent/[0.04] to-royal/[0.04] border border-border hover:shadow-premium transition-all"
              >
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-accent to-royal text-white grid place-items-center mb-4 shadow-glow-emerald">
                  <step.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <h4 className="font-heading font-semibold text-lg mb-2">{step.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Seller CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-8 relative overflow-hidden rounded-3xl bg-gradient-to-br from-foreground via-foreground to-foreground/90 text-white p-8 lg:p-12"
          >
            <div className="absolute -top-12 -right-12 h-64 w-64 rounded-full bg-royal/30 blur-3xl" />
            <div className="absolute -bottom-12 -left-12 h-64 w-64 rounded-full bg-emerald-accent/20 blur-3xl" />
            <div className="relative grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-balance">
                  Turn your closet into cash.
                </h3>
                <p className="mt-3 text-white/70 max-w-lg">
                  Join 28,000+ sellers earning an average of $340/month. No
                  listing fees, only a small 8% fee when you sell.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Button size="lg" className="h-12 px-6 rounded-xl bg-white text-foreground hover:bg-white/90">
                    <Camera className="mr-2 h-4 w-4" /> Start selling
                  </Button>
                  <Button size="lg" variant="outline" className="h-12 px-6 rounded-xl border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white">
                    Seller pricing
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: "$340", label: "Avg. monthly earnings" },
                  { value: "8%", label: "Flat seller fee" },
                  { value: "24h", label: "Avg. sale time" },
                  { value: "180K+", label: "Active buyers" },
                  { value: "0%", label: "Listing fees" },
                  { value: "1-tap", label: "Bank withdrawal" },
                ].map((stat) => (
                  <div key={stat.label} className="p-3 rounded-xl glass border-white/10">
                    <div className="font-price text-lg sm:text-xl font-bold text-white">
                      {stat.value}
                    </div>
                    <div className="text-[10px] text-white/60 mt-0.5 leading-tight">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
