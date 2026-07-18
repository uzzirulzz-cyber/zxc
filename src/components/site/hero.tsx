"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star, ShieldCheck, Leaf, Repeat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroFloatingProducts } from "@/lib/data";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-mesh-royal">
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border-royal/20 text-xs font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-accent opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-accent" />
              </span>
              <span className="text-foreground/80">2,841 new drops this week</span>
              <span className="text-royal font-semibold">Live now</span>
            </div>

            {/* BUY | SELL | REPEAT slogan */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="text-xs font-bold tracking-widest text-foreground">BUY</span>
              <span className="text-xs text-muted-foreground/40">|</span>
              <span className="text-xs font-bold tracking-widest text-royal">SELL</span>
              <span className="text-xs text-muted-foreground/40">|</span>
              <span className="text-xs font-bold tracking-widest text-foreground inline-flex items-center gap-1">
                <Repeat className="h-3 w-3" /> REPEAT
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] text-balance">
              Find your next
              <br className="hidden sm:block" />{" "}
              <span className="text-gradient-royal">favorite outfit</span>
              <br className="hidden sm:block" /> — for less.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 text-balance">
              Shop authenticated pre-owned fashion from top brands. Save money,
              reduce waste, and refresh your wardrobe — premium pieces, worn once,
              loved again.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button size="lg" className="h-12 px-6 text-base rounded-xl shadow-glow-royal group" asChild>
                <a href="#products">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-6 text-base rounded-xl glass-card border-foreground/10 hover:bg-foreground/5" asChild>
                <a href="#sell">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Sell Your Clothes
                </a>
              </Button>
            </div>

            {/* Trust stats */}
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
              {[
                { value: "50K+", label: "Authenticated items" },
                { value: "180K+", label: "Happy members" },
                { value: "4.9★", label: "Avg. seller rating" },
              ].map((s) => (
                <div key={s.label} className="text-center lg:text-left">
                  <div className="font-price text-2xl sm:text-3xl font-bold text-foreground">
                    {s.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-4 justify-center lg:justify-start text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-accent" /> Buyer protection
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Leaf className="h-4 w-4 text-emerald-accent" /> Carbon-neutral shipping
              </span>
            </div>
          </motion.div>

          {/* Right: floating product cards collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[480px] sm:h-[560px] lg:h-[600px] hidden md:block"
          >
            {/* Main image */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[280px] h-[360px] sm:w-[320px] sm:h-[420px] rounded-3xl overflow-hidden shadow-premium-lg ring-1 ring-white/40"
            >
              <Image
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&h=1000&q=80"
                alt="Stylish model wearing second-hand outfit"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 0px, 320px"
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="text-[10px] uppercase tracking-wider opacity-80">Featured drop</div>
                <div className="font-heading font-semibold text-lg leading-tight">
                  Curated streetwear drops
                </div>
              </div>
            </motion.div>

            {/* Floating product cards */}
            <FloatingCard
              product={heroFloatingProducts[0]}
              className="top-4 left-0 sm:left-4 animate-float-slow"
              style={{ animationDelay: "0s" }}
            />
            <FloatingCard
              product={heroFloatingProducts[1]}
              className="top-12 right-0 sm:right-2 animate-float-mid"
              style={{ animationDelay: "1.2s" }}
            />
            <FloatingCard
              product={heroFloatingProducts[2]}
              className="bottom-8 right-8 sm:right-16 animate-float-slow"
              style={{ animationDelay: "2.4s" }}
            />

            {/* Decorative gradient orbs */}
            <div className="absolute -top-8 -right-8 h-40 w-40 rounded-full bg-royal/20 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-emerald-accent/15 blur-3xl" />
          </motion.div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="relative">
        <svg
          className="block w-full h-12 lg:h-20 text-background"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,40 C360,100 1080,0 1440,60 L1440,100 L0,100 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}

function FloatingCard({
  product,
  className,
  style,
}: {
  product: { name: string; brand: string; price: number; image: string };
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      style={style}
      className={`absolute z-30 w-44 sm:w-52 rounded-2xl glass-strong shadow-premium-lg p-2.5 ${className}`}
    >
      <div className="relative h-24 sm:h-28 w-full rounded-xl overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="200px"
        />
        <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-white/90 backdrop-blur text-[9px] font-semibold text-foreground flex items-center gap-1">
          <ShieldCheck className="h-2.5 w-2.5 text-emerald-accent" /> Verified
        </div>
      </div>
      <div className="mt-2 px-0.5">
        <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
          {product.brand}
        </div>
        <div className="text-xs font-semibold text-foreground line-clamp-1 leading-tight">
          {product.name}
        </div>
        <div className="mt-1 flex items-center justify-between">
          <div className="font-price font-bold text-sm text-foreground">
            ${product.price}
          </div>
          <div className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> 4.9
          </div>
        </div>
      </div>
    </motion.div>
  );
}
