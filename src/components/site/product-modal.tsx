"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Heart,
  ShoppingBag,
  Zap,
  Star,
  ShieldCheck,
  Truck,
  RefreshCw,
  Lock,
  BadgeCheck,
  ChevronRight,
  MessageCircle,
  Plus,
  Minus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type Product, products as allProducts } from "@/lib/data";
import { useMarketplace } from "@/lib/store";
import { cn } from "@/lib/utils";

type Props = {
  product: Product | null;
  onClose: () => void;
  onView: (p: Product) => void;
};

export function ProductModal({ product, onClose, onView }: Props) {
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const { addToCart, setCartOpen, wishlist, toggleWishlist } = useMarketplace();

  const handleOpen = (p: Product | null) => {
    setActiveImg(0);
    setQty(1);
    onView(p);
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div
            className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="relative w-full max-w-5xl max-h-[95vh] sm:max-h-[90vh] bg-card rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-premium-lg flex flex-col"
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 z-30 h-10 w-10 rounded-full glass-strong grid place-items-center hover:bg-foreground/10 transition-colors"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid lg:grid-cols-2 overflow-y-auto thin-scrollbar">
              {/* Gallery */}
              <div className="p-4 sm:p-6 bg-muted/30">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted shadow-premium">
                  <Image
                    src={product.images[activeImg]}
                    alt={product.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    {product.badge && (
                      <Badge className="bg-foreground text-white border-0">
                        {product.badge}
                      </Badge>
                    )}
                    <Badge className="bg-emerald-accent/90 text-white border-0">
                      <ShieldCheck className="h-3 w-3 mr-1" /> Authenticated
                    </Badge>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={cn(
                        "relative aspect-square rounded-xl overflow-hidden border-2 transition-all",
                        activeImg === i
                          ? "border-royal shadow-glow-royal"
                          : "border-transparent opacity-70 hover:opacity-100"
                      )}
                    >
                      <Image
                        src={img}
                        alt=""
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="p-4 sm:p-6 lg:p-8 flex flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-royal">
                    {product.brand}
                  </span>
                  <Badge variant="outline" className="text-[10px]">
                    {product.condition}
                  </Badge>
                </div>
                <h2 className="font-heading font-bold text-xl sm:text-2xl lg:text-3xl leading-tight">
                  {product.title}
                </h2>

                <div className="flex items-center gap-3 mt-3 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="font-semibold">{product.rating}</span>
                    <span className="text-muted-foreground">
                      ({product.reviews} reviews)
                    </span>
                  </div>
                  <Separator orientation="vertical" className="h-4" />
                  <span className="text-muted-foreground inline-flex items-center gap-1">
                    <Truck className="h-3.5 w-3.5" /> {product.deliveryDays}-day delivery
                  </span>
                </div>

                {/* Price */}
                <div className="mt-5 flex items-end gap-3">
                  <span className="font-price font-bold text-3xl sm:text-4xl">
                    ${product.salePrice}
                  </span>
                  <span className="text-lg text-muted-foreground line-through mb-1">
                    ${product.originalPrice}
                  </span>
                  <Badge className="mb-1.5 bg-emerald-accent/15 text-emerald-700 border-0">
                    Save ${product.originalPrice - product.salePrice}
                  </Badge>
                </div>

                {/* Attributes */}
                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl border border-border p-3">
                    <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
                      Size
                    </div>
                    <div className="font-medium mt-0.5">{product.size}</div>
                  </div>
                  <div className="rounded-xl border border-border p-3">
                    <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
                      Color
                    </div>
                    <div className="font-medium mt-0.5">{product.color}</div>
                  </div>
                </div>

                {/* Qty + actions */}
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex items-center rounded-xl border border-border">
                    <button
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="h-10 w-10 grid place-items-center hover:bg-foreground/5 rounded-l-xl"
                      aria-label="Decrease"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center font-medium">{qty}</span>
                    <button
                      onClick={() => setQty((q) => q + 1)}
                      className="h-10 w-10 grid place-items-center hover:bg-foreground/5 rounded-r-xl"
                      aria-label="Increase"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    className={cn(
                      "h-10 w-10 shrink-0",
                      wishlist.includes(product.id) && "bg-royal text-white border-royal"
                    )}
                    onClick={() => toggleWishlist(product.id)}
                  >
                    <Heart className={cn("h-4 w-4", wishlist.includes(product.id) && "fill-current")} />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </Button>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-xl font-medium"
                    onClick={() => {
                      for (let i = 0; i < qty; i++) {
                        addToCart({
                          id: product.id,
                          title: product.title,
                          brand: product.brand,
                          price: product.salePrice,
                          image: product.images[0],
                          size: product.size,
                        });
                      }
                      onClose();
                      setCartOpen(true);
                    }}
                  >
                    <ShoppingBag className="h-4 w-4 mr-2" /> Add to Cart
                  </Button>
                  <Button
                    size="lg"
                    className="h-12 rounded-xl font-medium shadow-glow-royal"
                  >
                    <Zap className="h-4 w-4 mr-2" /> Buy Now
                  </Button>
                </div>

                {/* Tabs */}
                <Tabs defaultValue="seller" className="mt-6">
                  <TabsList className="w-full justify-start bg-foreground/5 rounded-xl h-auto p-1">
                    <TabsTrigger value="seller" className="rounded-lg text-xs">
                      Seller
                    </TabsTrigger>
                    <TabsTrigger value="details" className="rounded-lg text-xs">
                      Details
                    </TabsTrigger>
                    <TabsTrigger value="reviews" className="rounded-lg text-xs">
                      Reviews
                    </TabsTrigger>
                    <TabsTrigger value="delivery" className="rounded-lg text-xs">
                      Delivery
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="seller" className="mt-3 text-sm">
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-foreground/[0.03]">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-royal to-emerald-accent text-white grid place-items-center font-semibold">
                        {product.sellerName.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="font-heading font-semibold">
                            {product.sellerName}
                          </span>
                          {product.verified && (
                            <BadgeCheck className="h-4 w-4 text-royal" />
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground flex items-center gap-3 mt-0.5">
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            {product.sellerRating} rating
                          </span>
                          <span>{product.sellerSales.toLocaleString()} sales</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="rounded-lg">
                        Follow
                      </Button>
                    </div>
                  </TabsContent>
                  <TabsContent value="details" className="mt-3 text-sm space-y-2">
                    <Row label="Condition" value={product.condition} />
                    <Row label="Brand" value={product.brand} />
                    <Row label="Category" value={product.category} />
                    <Row label="Size" value={product.size} />
                    <Row label="Color" value={product.color} />
                    <Row label="Authenticity" value="Verified by Drip Again experts" />
                  </TabsContent>
                  <TabsContent value="reviews" className="mt-3 text-sm space-y-3">
                    {[
                      { name: "Jordan M.", rating: 5, text: "Exactly as described, shipped fast. Will buy again." },
                      { name: "Priya K.", rating: 5, text: "Authentication gave me total peace of mind. Top quality." },
                      { name: "Luca R.", rating: 4, text: "Minor wear on sole but otherwise great value for the price." },
                    ].map((r) => (
                      <div key={r.name} className="p-3 rounded-xl border border-border">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium">{r.name}</span>
                          <div className="flex">
                            {Array.from({ length: r.rating }).map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{r.text}</p>
                      </div>
                    ))}
                  </TabsContent>
                  <TabsContent value="delivery" className="mt-3 text-sm space-y-2">
                    <Row icon={<Truck className="h-3.5 w-3.5" />} label="Est. delivery" value={`${product.deliveryDays} business days`} />
                    <Row icon={<RefreshCw className="h-3.5 w-3.5" />} label="Returns" value="14-day free returns" />
                    <Row icon={<Lock className="h-3.5 w-3.5" />} label="Payments" value="Secured by 256-bit SSL" />
                    <Row icon={<ShieldCheck className="h-3.5 w-3.5" />} label="Protection" value="Full buyer protection until delivery" />
                  </TabsContent>
                </Tabs>

                {/* Similar products */}
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-heading font-semibold text-sm">Similar products</h4>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1">
                    {allProducts
                      .filter(
                        (p) =>
                          p.id !== product.id &&
                          (p.category === product.category || p.brand === product.brand)
                      )
                      .slice(0, 4)
                      .map((p) => (
                        <button
                          key={p.id}
                          onClick={() => handleOpen(p)}
                          className="shrink-0 w-28 text-left group"
                        >
                          <div className="relative aspect-square rounded-xl overflow-hidden bg-muted">
                            <Image
                              src={p.images[0]}
                              alt={p.title}
                              fill
                              sizes="120px"
                              className="object-cover group-hover:scale-110 transition-transform"
                            />
                          </div>
                          <div className="mt-1.5 text-[11px] font-medium line-clamp-1">
                            {p.title}
                          </div>
                          <div className="text-xs font-price font-bold text-royal">
                            ${p.salePrice}
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Row({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-muted-foreground inline-flex items-center gap-1.5">
        {icon}
        {label}
      </span>
      <span className="font-medium text-right">{value}</span>
    </div>
  );
}
