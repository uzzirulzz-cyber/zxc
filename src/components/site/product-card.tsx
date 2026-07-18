"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Heart,
  ShoppingBag,
  Zap,
  Star,
  ShieldCheck,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { type Product } from "@/lib/data";
import { useMarketplace } from "@/lib/store";
import { cn } from "@/lib/utils";

type Props = {
  product: Product;
  onView: (p: Product) => void;
  priority?: boolean;
};

const conditionColors: Record<string, string> = {
  "New with tags": "bg-emerald-accent/15 text-emerald-700 border-emerald-accent/20",
  "Like new": "bg-royal/15 text-royal border-royal/20",
  "Gently used": "bg-amber-500/15 text-amber-700 border-amber-500/20",
  Good: "bg-slate-500/15 text-slate-700 border-slate-500/20",
  Vintage: "bg-purple-500/15 text-purple-700 border-purple-500/20",
};

export function ProductCard({ product, onView, priority }: Props) {
  const { wishlist, toggleWishlist, addToCart, setCartOpen } = useMarketplace();
  const isWished = wishlist.includes(product.id);

  const discount = Math.round(
    ((product.originalPrice - product.salePrice) / product.originalPrice) * 100
  );

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      id: product.id,
      title: product.title,
      brand: product.brand,
      price: product.salePrice,
      image: product.images[0],
      size: product.size,
    });
    setCartOpen(true);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6 }}
      onClick={() => onView(product)}
      className="group relative bg-card rounded-2xl border border-border overflow-hidden hover:shadow-premium-lg transition-all cursor-pointer flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Secondary image on hover */}
        <Image
          src={product.images[1] || product.images[0]}
          alt=""
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />

        {/* Top overlays */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1.5">
            {product.badge && (
              <Badge className="bg-foreground text-white border-0 backdrop-blur shadow-sm">
                {product.badge}
              </Badge>
            )}
            <Badge
              variant="outline"
              className={cn(
                "bg-white/95 backdrop-blur border-0 shadow-sm",
                conditionColors[product.condition]
              )}
            >
              {product.condition}
            </Badge>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={cn(
              "h-9 w-9 rounded-full grid place-items-center backdrop-blur transition-all",
              isWished
                ? "bg-royal text-white shadow-glow-royal"
                : "bg-white/90 text-foreground hover:bg-white"
            )}
            aria-label="Toggle wishlist"
          >
            <Heart className={cn("h-4 w-4", isWished && "fill-current")} />
          </button>
        </div>

        {/* Hover quick actions */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <Button
            size="sm"
            onClick={handleQuickAdd}
            className="flex-1 h-9 rounded-xl bg-foreground text-white hover:bg-foreground/90 shadow-premium"
          >
            <ShoppingBag className="h-4 w-4 mr-1.5" /> Add
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={(e) => { e.stopPropagation(); onView(product); }}
            className="h-9 px-3 rounded-xl glass-strong"
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            onClick={(e) => { e.stopPropagation(); onView(product); }}
            className="h-9 px-3 rounded-xl bg-royal text-white hover:bg-royal/90 shadow-glow-royal"
          >
            <Zap className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Body */}
      <div className="p-3.5 flex flex-col gap-2 flex-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-royal">
            {product.brand}
          </span>
          <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="font-medium text-foreground">{product.rating}</span>
            <span>({product.reviews})</span>
          </div>
        </div>

        <h3 className="font-medium text-sm leading-snug line-clamp-2 group-hover:text-royal transition-colors">
          {product.title}
        </h3>

        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="px-1.5 py-0.5 rounded-md bg-foreground/5">
            Size {product.size}
          </span>
          <span className="truncate">{product.color}</span>
        </div>

        {/* Seller */}
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <span className="truncate">{product.sellerName}</span>
          {product.verified && (
            <ShieldCheck className="h-3 w-3 text-emerald-accent shrink-0" />
          )}
          <span className="ml-auto font-medium text-foreground">
            {product.sellerRating}
          </span>
        </div>

        {/* Price */}
        <div className="mt-auto pt-2 flex items-end justify-between gap-2">
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-price font-bold text-lg text-foreground">
                ${product.salePrice}
              </span>
              {discount > 0 && (
                <Badge className="bg-emerald-accent/15 text-emerald-700 border-0 text-[10px] font-semibold">
                  -{discount}%
                </Badge>
              )}
            </div>
            <span className="text-[11px] text-muted-foreground line-through">
              ${product.originalPrice}
            </span>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
              Delivery
            </div>
            <div className="text-[11px] font-medium text-foreground">
              {product.deliveryDays}d
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
