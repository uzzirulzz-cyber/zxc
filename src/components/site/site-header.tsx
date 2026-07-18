"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  Sparkles,
  Store,
  LayoutDashboard,
  LogOut,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMarketplace } from "@/lib/store";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "New In", href: "#new" },
  { label: "Sneakers", href: "#categories" },
  { label: "Luxury", href: "#brands" },
  { label: "Streetwear", href: "#categories" },
  { label: "Sell", href: "#sell" },
  { label: "How it works", href: "#how" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setCartOpen, setAuthOpen, setAuthMode, cartCount, wishlist } =
    useMarketplace();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const count = cartCount();
  const wishCount = wishlist.length;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled ? "glass-strong shadow-premium" : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 lg:h-18 items-center justify-between gap-4">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 shrink-0">
              <div className="relative h-9 w-9 rounded-xl bg-gradient-to-br from-royal to-emerald-accent flex items-center justify-center shadow-glow-royal">
                <Sparkles className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading font-bold text-lg tracking-tight">
                  Drip<span className="text-royal">Again</span>
                </span>
                <span className="text-[10px] text-muted-foreground hidden sm:block">
                  Premium resale fashion
                </span>
              </div>
            </a>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-foreground/5 rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Search (desktop) */}
            <div className="hidden md:flex items-center flex-1 max-w-md">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search 50,000+ items, brands, sizes…"
                  className="w-full h-10 pl-9 pr-16 rounded-xl bg-foreground/[0.04] border border-transparent focus:border-royal/30 focus:bg-white focus:ring-2 focus:ring-royal/15 outline-none text-sm transition-all placeholder:text-muted-foreground"
                />
                <kbd className="absolute right-2 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono rounded-md bg-foreground/5 border border-foreground/10 text-muted-foreground">
                  ⌘K
                </kbd>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-10 w-10"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="relative h-10 w-10"
                aria-label="Wishlist"
              >
                <Heart className="h-5 w-5" />
                {wishCount > 0 && (
                  <Badge className="absolute -top-0.5 -right-0.5 h-5 min-w-5 px-1 bg-royal text-white border-2 border-background">
                    {wishCount}
                  </Badge>
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="relative h-10 w-10"
                onClick={() => setCartOpen(true)}
                aria-label="Cart"
              >
                <ShoppingBag className="h-5 w-5" />
                {count > 0 && (
                  <Badge className="absolute -top-0.5 -right-0.5 h-5 min-w-5 px-1 bg-emerald-accent text-white border-2 border-background">
                    {count}
                  </Badge>
                )}
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 rounded-full"
                    aria-label="Account"
                  >
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-royal to-emerald-accent text-white grid place-items-center text-xs font-semibold">
                      DA
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="flex flex-col gap-0.5">
                    <span>Welcome back</span>
                    <span className="text-xs font-normal text-muted-foreground">
                      Sign in to sync your closet
                    </span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => { setAuthMode("login"); setAuthOpen(true); }}>
                    <User className="mr-2 h-4 w-4" /> Sign in
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => { setAuthMode("register"); setAuthOpen(true); }}>
                    <Sparkles className="mr-2 h-4 w-4" /> Create account
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Store className="mr-2 h-4 w-4" /> Sell on DripAgain
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" /> Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-muted-foreground">
                    <LogOut className="mr-2 h-4 w-4" /> Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden h-10 w-10"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden glass-strong border-t border-border"
            >
              <div className="px-4 py-4 space-y-1">
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search items…"
                    className="w-full h-11 pl-9 pr-4 rounded-xl bg-foreground/[0.04] outline-none text-sm"
                  />
                </div>
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-foreground/5"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <Button variant="outline" onClick={() => { setAuthMode("login"); setAuthOpen(true); setMobileOpen(false); }}>
                    Sign in
                  </Button>
                  <Button onClick={() => { setAuthMode("register"); setAuthOpen(true); setMobileOpen(false); }}>
                    Sign up
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <div className="h-16 lg:h-18" />
    </>
  );
}
