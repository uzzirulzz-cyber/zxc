"use client";

import { useState } from "react";
import { type Product } from "@/lib/data";
import { SiteHeader } from "@/components/site/site-header";
import { Hero } from "@/components/site/hero";
import { TrustBar } from "@/components/site/trust-bar";
import { Categories } from "@/components/site/categories";
import { Brands } from "@/components/site/brands";
import { ProductsSection } from "@/components/site/products-section";
import { HowItWorks } from "@/components/site/how-it-works";
import { Dashboards } from "@/components/site/dashboards";
import { PaymentsSection } from "@/components/site/payments-section";
import { Testimonials } from "@/components/site/testimonials";
import { Sustainability } from "@/components/site/sustainability";
import { SiteFooter } from "@/components/site/site-footer";
import { ProductModal } from "@/components/site/product-modal";
import { AuthModal } from "@/components/site/auth-modal";
import { CartDrawer } from "@/components/site/cart-drawer";

export default function StorefrontPage() {
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <Categories />
        <Brands />
        <ProductsSection onView={setActiveProduct} />
        <HowItWorks />
        <Dashboards />
        <PaymentsSection />
        <Sustainability />
        <Testimonials />
      </main>
      <SiteFooter />

      {/* Overlays */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onView={setActiveProduct}
      />
      <AuthModal />
      <CartDrawer />
    </div>
  );
}
