"use client";

import { Twitter, Instagram, Facebook, Youtube, ArrowRight, Repeat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "./logo";

const footerLinks = [
  {
    title: "Shop",
    links: ["New arrivals", "Sneakers", "Luxury bags", "Streetwear", "Vintage", "Watches", "Sale"],
  },
  {
    title: "Sell",
    links: ["Start selling", "Seller dashboard", "Pricing & fees", "Seller guide", "Authentication", "Seller protection"],
  },
  {
    title: "Company",
    links: ["About us", "Sustainability", "Press", "Careers", "Blog", "Impact report", "Affiliates"],
  },
  {
    title: "Help",
    links: ["Help center", "Track order", "Returns", "Buyer protection", "Contact support", "Trust & safety"],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-foreground text-background">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-balance">
                Get early access to fresh drops.
              </h3>
              <p className="mt-2 text-sm text-white/70 max-w-md">
                Join 180K+ members. Weekly curated drops, exclusive deals, and
                seller insights — straight to your inbox.
              </p>
            </div>
            <form className="flex flex-col sm:flex-row gap-2">
              <Input
                type="email"
                placeholder="you@example.com"
                className="h-12 rounded-xl bg-white/10 border-white/10 text-white placeholder:text-white/50"
              />
              <Button size="lg" className="h-12 px-6 rounded-xl bg-white text-foreground hover:bg-white/90 shrink-0">
                Subscribe <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          <div className="col-span-2">
            <a href="#" className="inline-flex items-center gap-2 mb-4">
              <Logo size={36} showText={false} />
              <span className="font-heading font-bold text-lg">
                Drip<span className="text-royal"> Again</span>
              </span>
            </a>
            <p className="text-sm text-white/70 max-w-xs leading-relaxed">
              Premium Fashion. Worn Once. Loved Again. The world's most trusted
              second-hand fashion marketplace.
            </p>
            {/* BUY | SELL | REPEAT slogan */}
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              <span className="text-xs font-semibold text-white">BUY</span>
              <span className="text-xs text-white/30">|</span>
              <span className="text-xs font-semibold text-royal">SELL</span>
              <span className="text-xs text-white/30">|</span>
              <span className="text-xs font-semibold text-white inline-flex items-center gap-1">
                <Repeat className="h-3 w-3" /> REPEAT
              </span>
            </div>
            <div className="flex gap-2 mt-5">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-9 w-9 rounded-lg bg-white/5 hover:bg-white/10 grid place-items-center transition-colors"
                  aria-label="Social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="font-heading font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-white/60">
            © 2026 Drip Again, Inc. All rights reserved. Premium resale, reimagined.
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/60">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Cookies</a>
            <a href="#" className="hover:text-white">Accessibility</a>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-accent" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
