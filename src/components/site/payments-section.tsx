"use client";

import { motion } from "framer-motion";
import {
  CreditCard,
  Wallet,
  Building2,
  Apple,
  CheckCircle2,
} from "lucide-react";
import { paymentMethods } from "@/lib/data";

const iconMap = {
  card: CreditCard,
  "credit-card": CreditCard,
  apple: Apple,
  wallet: Wallet,
  paypal: Wallet,
  "building-2": Building2,
} as const;

export function PaymentsSection() {
  return (
    <section className="py-16 lg:py-20 bg-card border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: copy + payments */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal/10 text-royal text-xs font-semibold mb-3">
              Flexible payments
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-balance">
              Pay your way, securely.
            </h2>
            <p className="mt-3 text-muted-foreground max-w-lg">
              We support all major payment methods including region-specific
              gateways. Every transaction is encrypted and protected by escrow
              until your item arrives safely.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {paymentMethods.map((m, i) => {
                const Icon = iconMap[m.icon as keyof typeof iconMap] || CreditCard;
                return (
                  <motion.div
                    key={m.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="p-3 rounded-xl border border-border bg-background hover:shadow-premium transition-all"
                  >
                    <Icon className="h-5 w-5 mb-1.5 text-royal" />
                    <div className="text-xs font-medium">{m.name}</div>
                  </motion.div>
                );
              })}
            </div>

            <ul className="mt-6 space-y-2 text-sm">
              {[
                "Escrow-held payments until delivery confirmation",
                "Split into 4 interest-free installments (BNPL)",
                "Multi-currency support across 35+ countries",
                "1-tap wallet withdrawals for sellers",
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-accent mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: card visual */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-[16/10] rounded-3xl bg-gradient-to-br from-foreground via-foreground to-foreground/90 p-8 text-white shadow-premium-lg overflow-hidden">
              <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-royal/40 blur-3xl" />
              <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-emerald-accent/30 blur-3xl" />

              <div className="relative h-full flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-white/60">
                      Drip Again Wallet
                    </div>
                    <div className="font-heading font-bold text-lg mt-0.5">
                      Premium Member
                    </div>
                  </div>
                  <div className="h-10 w-12 rounded-md bg-gradient-to-br from-amber-300 to-amber-500 shadow-inner" />
                </div>

                <div>
                  <div className="font-price text-xl sm:text-2xl tracking-wider mb-3">
                    •••• •••• •••• 4291
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-[9px] uppercase tracking-widest text-white/50">
                        Card holder
                      </div>
                      <div className="text-sm font-medium">Alex Carter</div>
                    </div>
                    <div>
                      <div className="text-[9px] uppercase tracking-widest text-white/50">
                        Expires
                      </div>
                      <div className="text-sm font-medium font-price">08/29</div>
                    </div>
                    <div>
                      <div className="text-[9px] uppercase tracking-widest text-white/50">
                        Balance
                      </div>
                      <div className="text-sm font-medium font-price">$1,284.50</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating chips */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -left-4 sm:-left-6 px-3 py-2 rounded-xl glass-strong shadow-premium flex items-center gap-2"
            >
              <div className="h-7 w-7 rounded-lg bg-emerald-accent/15 grid place-items-center">
                <CheckCircle2 className="h-4 w-4 text-emerald-accent" />
              </div>
              <div>
                <div className="text-[10px] text-muted-foreground">Payment</div>
                <div className="text-xs font-semibold">Secured</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 -right-4 sm:-right-6 px-3 py-2 rounded-xl glass-strong shadow-premium"
            >
              <div className="text-[10px] text-muted-foreground">Refund window</div>
              <div className="text-xs font-semibold">14-day returns</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
