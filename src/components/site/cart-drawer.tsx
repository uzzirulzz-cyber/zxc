"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  X,
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  ShieldCheck,
  ArrowRight,
  Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useMarketplace } from "@/lib/store";
import { paymentMethods } from "@/lib/data";

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cart,
    removeFromCart,
    updateQty,
    cartTotal,
    clearCart,
  } = useMarketplace();

  const total = cartTotal();
  const shipping = total > 100 ? 0 : 6.95;
  const tax = total * 0.08;
  const grand = total + shipping + tax;

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100]"
        >
          <div
            className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
            className="absolute right-0 top-0 bottom-0 w-full sm:max-w-md bg-card shadow-premium-lg flex flex-col"
          >
            {/* Header */}
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" />
                <h3 className="font-heading font-semibold text-lg">Your bag</h3>
                <Badge className="bg-foreground text-background border-0">
                  {cart.reduce((a, c) => a + c.qty, 0)}
                </Badge>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="h-9 w-9 rounded-full bg-foreground/5 hover:bg-foreground/10 grid place-items-center"
                aria-label="Close cart"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto thin-scrollbar p-5 space-y-3">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="h-20 w-20 rounded-full bg-foreground/5 grid place-items-center mb-4">
                    <ShoppingBag className="h-9 w-9 text-muted-foreground" />
                  </div>
                  <h4 className="font-heading font-semibold mb-1">Your bag is empty</h4>
                  <p className="text-sm text-muted-foreground mb-4 max-w-xs">
                    Discover authenticated premium pieces and add them to your bag.
                  </p>
                  <Button onClick={() => setCartOpen(false)} className="rounded-xl">
                    Browse drops
                  </Button>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex gap-3 p-3 rounded-2xl border border-border hover:bg-muted/30 transition-colors"
                  >
                    <div className="relative h-20 w-20 rounded-xl overflow-hidden bg-muted shrink-0">
                      <Image src={item.image} alt={item.title} fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] uppercase tracking-wider text-royal font-semibold">
                        {item.brand}
                      </div>
                      <div className="text-sm font-medium line-clamp-1">{item.title}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">Size {item.size}</div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center rounded-lg border border-border">
                          <button
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            className="h-7 w-7 grid place-items-center hover:bg-foreground/5 rounded-l-lg"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            className="h-7 w-7 grid place-items-center hover:bg-foreground/5 rounded-r-lg"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="font-price font-bold text-sm">
                          ${(item.price * item.qty).toFixed(2)}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="h-7 w-7 grid place-items-center text-muted-foreground hover:text-red-500 self-start"
                      aria-label="Remove"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </motion.div>
                ))
              )}

              {cart.length > 0 && (
                <button
                  onClick={clearCart}
                  className="text-xs text-muted-foreground hover:text-red-500 inline-flex items-center gap-1 mt-2"
                >
                  <Trash2 className="h-3 w-3" /> Clear bag
                </button>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-border p-5 space-y-3">
                {/* Coupon */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      placeholder="Promo code"
                      className="w-full h-9 pl-8 pr-3 rounded-lg bg-foreground/[0.04] border border-border text-xs outline-none focus:border-royal/30"
                    />
                  </div>
                  <Button variant="outline" size="sm" className="rounded-lg">Apply</Button>
                </div>

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-price font-medium">${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-price font-medium">
                      {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (8%)</span>
                    <span className="font-price font-medium">${tax.toFixed(2)}</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between items-center">
                    <span className="font-heading font-semibold">Total</span>
                    <span className="font-price text-xl font-bold">${grand.toFixed(2)}</span>
                  </div>
                </div>

                <Button className="w-full h-11 rounded-xl shadow-glow-royal font-medium">
                  Secure checkout <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                <div className="flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground">
                  <ShieldCheck className="h-3 w-3 text-emerald-accent" />
                  256-bit SSL · Buyer protection · 14-day returns
                </div>

                {/* Payment methods */}
                <div className="flex items-center justify-center gap-1.5 pt-1">
                  {paymentMethods.map((m) => (
                    <div
                      key={m.name}
                      title={m.name}
                      className="h-6 px-2 rounded-md bg-foreground/[0.04] border border-border text-[9px] font-medium text-muted-foreground grid place-items-center"
                    >
                      {m.name}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
