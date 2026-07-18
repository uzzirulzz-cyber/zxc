"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  ShoppingCart,
  Heart,
  Wallet,
  Bell,
  Package,
  Tag,
  TrendingUp,
  Users,
  ShieldCheck,
  Settings,
  BarChart3,
  Boxes,
  CreditCard,
  Tag as TagIcon,
  FolderTree,
  FileText,
  HeadphonesIcon,
  ArrowUpRight,
  ArrowDownRight,
  Search,
  Plus,
  CheckCircle2,
  Clock,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type DashType = "buyer" | "seller" | "admin";

export function Dashboards() {
  const [type, setType] = useState<DashType>("buyer");

  return (
    <section id="dashboards" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/5 text-xs font-semibold mb-3">
            Powerful dashboards
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-balance">
            One platform. Three control centers.
          </h2>
          <p className="mt-4 text-muted-foreground">
            From tracking orders to scaling your store to moderating the
            marketplace — everything lives in a single, beautifully designed
            dashboard.
          </p>
        </div>

        <Tabs value={type} onValueChange={(v) => setType(v as DashType)} className="w-full">
          <TabsList className="mx-auto flex w-fit bg-foreground/5 rounded-2xl h-auto p-1.5 mb-8">
            <TabsTrigger value="buyer" className="rounded-xl px-4 sm:px-6 data-[state=active]:bg-card data-[state=active]:shadow-premium">
              <LayoutDashboard className="h-4 w-4 mr-2" /> Buyer
            </TabsTrigger>
            <TabsTrigger value="seller" className="rounded-xl px-4 sm:px-6 data-[state=active]:bg-card data-[state=active]:shadow-premium">
              <Tag className="h-4 w-4 mr-2" /> Seller
            </TabsTrigger>
            <TabsTrigger value="admin" className="rounded-xl px-4 sm:px-6 data-[state=active]:bg-card data-[state=active]:shadow-premium">
              <ShieldCheck className="h-4 w-4 mr-2" /> Admin
            </TabsTrigger>
          </TabsList>

          <TabsContent value="buyer">
            <BuyerDashboard />
          </TabsContent>
          <TabsContent value="seller">
            <SellerDashboard />
          </TabsContent>
          <TabsContent value="admin">
            <AdminDashboard />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

function DashShell({
  sidebar,
  children,
}: {
  sidebar: { icon: any; label: string; active?: boolean; badge?: string }[];
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-border bg-card overflow-hidden shadow-premium">
      <div className="grid lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside className="hidden lg:block bg-muted/30 border-r border-border p-4">
          <div className="flex items-center gap-2 mb-6 px-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-royal to-emerald-accent" />
            <span className="font-heading font-semibold text-sm">Dashboard</span>
          </div>
          <nav className="space-y-1">
            {sidebar.map((item) => (
              <button
                key={item.label}
                className={cn(
                  "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
                  item.active
                    ? "bg-foreground text-background font-medium"
                    : "text-foreground/70 hover:bg-foreground/5"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <Badge className="bg-royal text-white border-0 text-[10px] px-1.5">
                    {item.badge}
                  </Badge>
                )}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <div className="p-4 sm:p-6 lg:p-8 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  delta,
  positive = true,
  icon: Icon,
  sparkline,
}: {
  label: string;
  value: string;
  delta?: string;
  positive?: boolean;
  icon: any;
  sparkline?: number[];
}) {
  return (
    <div className="p-4 rounded-2xl border border-border bg-background">
      <div className="flex items-center justify-between mb-3">
        <div className="h-9 w-9 rounded-lg bg-foreground/5 grid place-items-center">
          <Icon className="h-4 w-4" />
        </div>
        {delta && (
          <Badge
            className={cn(
              "border-0 text-[10px]",
              positive ? "bg-emerald-accent/15 text-emerald-700" : "bg-red-500/15 text-red-600"
            )}
          >
            {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {delta}
          </Badge>
        )}
      </div>
      <div className="font-price text-2xl font-bold">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
      {sparkline && (
        <div className="flex items-end gap-1 mt-3 h-8">
          {sparkline.map((v, i) => (
            <div
              key={i}
              className="flex-1 bg-gradient-to-t from-royal/30 to-royal rounded-sm"
              style={{ height: `${v * 100}%` }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function BuyerDashboard() {
  return (
    <DashShell
      sidebar={[
        { icon: LayoutDashboard, label: "Overview", active: true },
        { icon: ShoppingCart, label: "Orders", badge: "3" },
        { icon: Heart, label: "Wishlist", badge: "12" },
        { icon: Package, label: "Saved searches" },
        { icon: Wallet, label: "Wallet", badge: "$45" },
        { icon: TagIcon, label: "Coupons", badge: "4" },
        { icon: Bell, label: "Notifications", badge: "5" },
        { icon: Settings, label: "Settings" },
      ]}
    >
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="font-heading font-bold text-xl">Welcome back, Alex</h3>
          <p className="text-sm text-muted-foreground">
            Here's a snapshot of your Drip Again activity.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="rounded-lg">
            <Search className="h-4 w-4 mr-2" /> Track order
          </Button>
          <Button size="sm" className="rounded-lg">
            <Plus className="h-4 w-4 mr-2" /> Add funds
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <StatCard label="Active orders" value="3" delta="2 new" icon={Package} sparkline={[0.3, 0.5, 0.4, 0.7, 0.6, 0.9]} />
        <StatCard label="Wishlist items" value="12" delta="+4 this wk" icon={Heart} sparkline={[0.4, 0.5, 0.6, 0.5, 0.7, 0.8]} />
        <StatCard label="Wallet balance" value="$45.20" delta="+$15" icon={Wallet} sparkline={[0.2, 0.3, 0.5, 0.4, 0.6, 0.5]} />
        <StatCard label="Total saved" value="$1,284" delta="vs retail" icon={TrendingUp} sparkline={[0.5, 0.6, 0.7, 0.8, 0.85, 0.95]} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 p-5 rounded-2xl border border-border bg-background">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-heading font-semibold">Recent orders</h4>
            <Button variant="ghost" size="sm" className="text-xs">View all</Button>
          </div>
          <div className="space-y-2">
            {[
              { name: "Air Jordan 1 'Chicago'", brand: "Nike", status: "shipped", price: 219, eta: "2 days" },
              { name: "Marmont Shoulder Bag", brand: "Gucci", status: "delivered", price: 1590, eta: "Arrived" },
              { name: "Levi's 501 Denim", brand: "Levi's", status: "processing", price: 49, eta: "5 days" },
            ].map((o) => (
              <div key={o.name} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-royal/20 to-emerald-accent/20" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground">{o.brand}</div>
                  <div className="text-sm font-medium truncate">{o.name}</div>
                </div>
                <div className="text-right hidden sm:block">
                  <div className="text-xs text-muted-foreground">ETA</div>
                  <div className="text-sm font-medium">{o.eta}</div>
                </div>
                <Badge
                  className={cn(
                    "border-0 text-[10px]",
                    o.status === "delivered" && "bg-emerald-accent/15 text-emerald-700",
                    o.status === "shipped" && "bg-royal/15 text-royal",
                    o.status === "processing" && "bg-amber-500/15 text-amber-700"
                  )}
                >
                  {o.status === "delivered" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                  {o.status === "shipped" && <Truck className="h-3 w-3 mr-1" />}
                  {o.status === "processing" && <Clock className="h-3 w-3 mr-1" />}
                  {o.status}
                </Badge>
                <div className="font-price font-bold text-sm w-16 text-right">${o.price}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-gradient-to-br from-royal/5 to-emerald-accent/5">
          <h4 className="font-heading font-semibold mb-3">Loyalty progress</h4>
          <div className="text-sm text-muted-foreground mb-3">
            <span className="font-price text-2xl font-bold text-foreground">Gold</span> tier — 4 orders to Platinum
          </div>
          <Progress value={72} className="h-2 mb-4" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Member since</span>
              <span className="font-medium">Mar 2024</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total saved</span>
              <span className="font-medium text-emerald-700">$1,284</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">CO₂ offset</span>
              <span className="font-medium">42 kg</span>
            </div>
          </div>
          <Button size="sm" className="w-full mt-4 rounded-lg">Redeem rewards</Button>
        </div>
      </div>
    </DashShell>
  );
}

function SellerDashboard() {
  return (
    <DashShell
      sidebar={[
        { icon: BarChart3, label: "Analytics", active: true },
        { icon: Boxes, label: "Inventory", badge: "28" },
        { icon: ShoppingCart, label: "Orders", badge: "7" },
        { icon: CreditCard, label: "Payments" },
        { icon: Users, label: "Customers" },
        { icon: TagIcon, label: "Promotions" },
        { icon: Bell, label: "Messages", badge: "3" },
        { icon: Settings, label: "Store settings" },
      ]}
    >
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="font-heading font-bold text-xl">SoleArchive store</h3>
          <p className="text-sm text-muted-foreground inline-flex items-center gap-1.5">
            <Badge className="bg-emerald-accent/15 text-emerald-700 border-0 text-[10px]">
              <CheckCircle2 className="h-3 w-3 mr-1" /> Verified seller
            </Badge>
            4.95 rating · 1,240 sales
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="rounded-lg">
            <Plus className="h-4 w-4 mr-2" /> List item
          </Button>
          <Button size="sm" className="rounded-lg">
            Withdraw $1,284
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <StatCard label="Revenue (30d)" value="$3,284" delta="+18%" icon={TrendingUp} sparkline={[0.4, 0.5, 0.6, 0.55, 0.7, 0.85, 0.9]} />
        <StatCard label="Items sold" value="42" delta="+9" icon={Boxes} sparkline={[0.3, 0.4, 0.5, 0.6, 0.55, 0.7, 0.8]} />
        <StatCard label="Avg. sale price" value="$78" delta="+$4" icon={TagIcon} sparkline={[0.5, 0.55, 0.6, 0.65, 0.7, 0.75]} />
        <StatCard label="Conversion" value="6.4%" delta="+1.2%" icon={BarChart3} sparkline={[0.3, 0.4, 0.45, 0.5, 0.6, 0.65]} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 p-5 rounded-2xl border border-border bg-background">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-heading font-semibold">Sales this week</h4>
            <div className="flex gap-1 text-xs">
              {["7D", "30D", "90D"].map((p, i) => (
                <button
                  key={p}
                  className={cn(
                    "px-2 py-0.5 rounded-md",
                    i === 0 ? "bg-foreground text-background" : "text-muted-foreground"
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          {/* Chart */}
          <div className="h-40 flex items-end gap-2">
            {[0.4, 0.55, 0.7, 0.5, 0.8, 0.6, 0.95].map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                <div className="w-full bg-gradient-to-t from-royal/40 to-royal rounded-md" style={{ height: `${v * 100}%` }} />
                <span className="text-[10px] text-muted-foreground">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-background">
          <h4 className="font-heading font-semibold mb-3">Top listings</h4>
          <div className="space-y-3">
            {[
              { name: "Air Jordan 1 'Chicago'", views: 412, sales: 8 },
              { name: "Yeezy 350 V2 Zebra", views: 287, sales: 5 },
              { name: "Nike Tech Fleece Hoodie", views: 198, sales: 12 },
            ].map((l) => (
              <div key={l.name} className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-lg bg-muted shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium truncate">{l.name}</div>
                  <div className="text-[10px] text-muted-foreground">{l.views} views · {l.sales} sold</div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-emerald-accent" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashShell>
  );
}

function AdminDashboard() {
  return (
    <DashShell
      sidebar={[
        { icon: LayoutDashboard, label: "Overview", active: true },
        { icon: Users, label: "Users", badge: "12K" },
        { icon: ShieldCheck, label: "Seller approvals", badge: "8" },
        { icon: Boxes, label: "Product moderation", badge: "23" },
        { icon: ShoppingCart, label: "Orders" },
        { icon: CreditCard, label: "Payments" },
        { icon: TagIcon, label: "Coupons" },
        { icon: FolderTree, label: "Categories" },
        { icon: Tag, label: "Brands" },
        { icon: FileText, label: "Reports" },
        { icon: HeadphonesIcon, label: "Support", badge: "4" },
        { icon: Settings, label: "Settings" },
      ]}
    >
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="font-heading font-bold text-xl">Marketplace overview</h3>
          <p className="text-sm text-muted-foreground">
            Real-time metrics across the Drip Again platform.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="rounded-lg">
            <FileText className="h-4 w-4 mr-2" /> Export report
          </Button>
          <Button size="sm" className="rounded-lg">
            <HeadphonesIcon className="h-4 w-4 mr-2" /> Support center
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <StatCard label="GMV (30d)" value="$487K" delta="+22%" icon={TrendingUp} sparkline={[0.4, 0.5, 0.6, 0.55, 0.7, 0.85, 0.95]} />
        <StatCard label="Active users" value="28.4K" delta="+8%" icon={Users} sparkline={[0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8]} />
        <StatCard label="New listings" value="1,847" delta="+312" icon={Boxes} sparkline={[0.3, 0.4, 0.5, 0.55, 0.6, 0.7, 0.85]} />
        <StatCard label="Dispute rate" value="0.4%" delta="-0.1%" icon={ShieldCheck} positive sparkline={[0.6, 0.55, 0.5, 0.45, 0.4, 0.35]} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 p-5 rounded-2xl border border-border bg-background">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-heading font-semibold">Pending approvals</h4>
            <Badge className="bg-amber-500/15 text-amber-700 border-0 text-[10px]">
              <Clock className="h-3 w-3 mr-1" /> 31 awaiting
            </Badge>
          </div>
          <div className="space-y-2">
            {[
              { type: "Seller verification", name: "VintageVault", age: "2h ago" },
              { type: "Product moderation", name: "Louis Vuitton Keepall", age: "4h ago" },
              { type: "Authentication review", name: "Rolex Daytona", age: "6h ago" },
              { type: "Seller verification", name: "ThriftHub_NYC", age: "8h ago" },
            ].map((a) => (
              <div key={a.name} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                <div className="h-9 w-9 rounded-lg bg-amber-500/15 grid place-items-center">
                  <Clock className="h-4 w-4 text-amber-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground">{a.type}</div>
                  <div className="text-sm font-medium truncate">{a.name}</div>
                </div>
                <span className="text-[10px] text-muted-foreground">{a.age}</span>
                <Button size="sm" variant="outline" className="rounded-lg h-7 text-xs">Review</Button>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-gradient-to-br from-foreground to-foreground/90 text-white">
          <h4 className="font-heading font-semibold mb-4">Top categories</h4>
          <div className="space-y-3">
            {[
              { name: "Sneakers", value: 32, color: "bg-royal" },
              { name: "Streetwear", value: 24, color: "bg-emerald-accent" },
              { name: "Bags", value: 18, color: "bg-purple-400" },
              { name: "Women's clothing", value: 14, color: "bg-amber-400" },
              { name: "Other", value: 12, color: "bg-pink-400" },
            ].map((c) => (
              <div key={c.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/80">{c.name}</span>
                  <span className="font-price font-bold">{c.value}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className={cn("h-full rounded-full", c.color)} style={{ width: `${c.value}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-white/10">
            <div className="text-xs text-white/60 mb-1">Platform health</div>
            <div className="flex items-center gap-2">
              <div className="font-price text-2xl font-bold">99.98%</div>
              <Badge className="bg-emerald-accent/20 text-emerald-300 border-0">Healthy</Badge>
            </div>
          </div>
        </div>
      </div>
    </DashShell>
  );
}
