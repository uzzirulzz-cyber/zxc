"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  Boxes,
  ShoppingCart,
  CreditCard,
  Tag,
  FolderTree,
  Tag as TagIcon,
  FileText,
  HeadphonesIcon,
  Settings,
  LogOut,
  Search,
  Bell,
  Menu,
  X,
  Store,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  TrendingUp,
  DollarSign,
  Activity,
  ChevronRight,
  Plus,
  Filter,
  Download,
  MoreHorizontal,
  AlertTriangle,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { LogoMark } from "@/components/site/logo";
import { cn } from "@/lib/utils";
import {
  adminUsers,
  sellerApprovals,
  moderationItems,
  adminOrders,
  supportTickets,
  adminCategories,
  adminBrands,
  adminCoupons,
  revenueData,
  recentActivity,
} from "@/lib/admin-data";

type Section =
  | "overview"
  | "users"
  | "sellers"
  | "moderation"
  | "orders"
  | "payments"
  | "coupons"
  | "categories"
  | "brands"
  | "reports"
  | "support"
  | "settings";

const navItems: { id: Section; label: string; icon: any; badge?: string }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "users", label: "Users", icon: Users, badge: "12K" },
  { id: "sellers", label: "Seller approvals", icon: ShieldCheck, badge: "5" },
  { id: "moderation", label: "Product moderation", icon: Boxes, badge: "4" },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "coupons", label: "Coupons", icon: Tag },
  { id: "categories", label: "Categories", icon: FolderTree },
  { id: "brands", label: "Brands", icon: TagIcon },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "support", label: "Customer support", icon: HeadphonesIcon, badge: "4" },
  { id: "settings", label: "Settings", icon: Settings },
];

export function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [section, setSection] = useState<Section>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNav = (id: Section) => {
    setSection(id);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-muted/30 flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-card border-r border-border flex flex-col transition-transform duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-border shrink-0">
          <a href="/admin" className="flex items-center gap-2">
            <LogoMark size={32} />
            <div className="flex flex-col leading-none">
              <span className="font-heading font-bold text-sm">Drip Again</span>
              <span className="text-[10px] text-muted-foreground">Admin Console</span>
            </div>
          </a>
          <button
            className="lg:hidden h-8 w-8 grid place-items-center rounded-md hover:bg-foreground/5"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto thin-scrollbar p-3 space-y-0.5">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={cn(
                "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
                section === item.id
                  ? "bg-foreground text-background font-medium"
                  : "text-foreground/70 hover:bg-foreground/5"
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <Badge
                  className={cn(
                    "border-0 text-[10px] px-1.5",
                    section === item.id
                      ? "bg-background/20 text-background"
                      : "bg-royal text-white"
                  )}
                >
                  {item.badge}
                </Badge>
              )}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-border space-y-1">
          <a
            href="/storefront"
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-foreground/70 hover:bg-foreground/5 transition-colors"
          >
            <Store className="h-4 w-4" /> View storefront
          </a>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-foreground/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar */}
        <header className="h-16 sticky top-0 z-20 glass-strong border-b border-border flex items-center justify-between px-4 sm:px-6 gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              className="lg:hidden h-9 w-9 grid place-items-center rounded-md hover:bg-foreground/5"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-heading font-bold text-base sm:text-lg truncate">
                {navItems.find((n) => n.id === section)?.label}
              </h1>
              <p className="text-[11px] text-muted-foreground hidden sm:block">
                Drip Again admin console · {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative hidden md:block w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users, orders, products…"
                className="h-9 pl-9 pr-3 rounded-lg bg-foreground/[0.04] border-transparent text-sm"
              />
            </div>
            <Button variant="ghost" size="icon" className="relative h-9 w-9">
              <Bell className="h-4 w-4" />
              <Badge className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 bg-red-500 text-white border-2 border-background text-[9px]">
                7
              </Badge>
            </Button>
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-gradient-to-br from-royal to-emerald-accent text-white text-xs">
                AD
              </AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Section content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {section === "overview" && <OverviewSection />}
              {section === "users" && <UsersSection />}
              {section === "sellers" && <SellersSection />}
              {section === "moderation" && <ModerationSection />}
              {section === "orders" && <OrdersSection />}
              {section === "payments" && <PaymentsSection />}
              {section === "coupons" && <CouponsSection />}
              {section === "categories" && <CategoriesSection />}
              {section === "brands" && <BrandsSection />}
              {section === "reports" && <ReportsSection />}
              {section === "support" && <SupportSection />}
              {section === "settings" && <SettingsSection />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

/* ---------- shared bits ---------- */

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
    <div className="p-5 rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between mb-3">
        <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-royal/10 to-emerald-accent/10 grid place-items-center">
          <Icon className="h-5 w-5 text-royal" />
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

function SectionHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
      <div>
        <h2 className="font-heading font-bold text-xl">{title}</h2>
        {description && (
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

const statusVariants: Record<string, string> = {
  Active: "bg-emerald-accent/15 text-emerald-700",
  Pending: "bg-amber-500/15 text-amber-700",
  Suspended: "bg-red-500/15 text-red-600",
  Open: "bg-royal/15 text-royal",
  Resolved: "bg-emerald-accent/15 text-emerald-700",
  Shipped: "bg-royal/15 text-royal",
  Delivered: "bg-emerald-accent/15 text-emerald-700",
  Paid: "bg-emerald-accent/15 text-emerald-700",
  Refunded: "bg-purple-500/15 text-purple-700",
  Disputed: "bg-red-500/15 text-red-600",
  Scheduled: "bg-amber-500/15 text-amber-700",
  Expired: "bg-muted text-muted-foreground",
};

const priorityVariants: Record<string, string> = {
  Urgent: "bg-red-500/15 text-red-600",
  High: "bg-amber-500/15 text-amber-700",
  Medium: "bg-royal/15 text-royal",
  Low: "bg-muted text-muted-foreground",
};

/* ---------- Overview ---------- */

function OverviewSection() {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Marketplace overview"
        description="Real-time metrics across the Drip Again platform."
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="rounded-lg">
              <Download className="h-4 w-4 mr-2" /> Export
            </Button>
            <Button size="sm" className="rounded-lg">
              <Plus className="h-4 w-4 mr-2" /> New report
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="GMV (30d)" value="$487K" delta="+22%" icon={DollarSign} sparkline={[0.4, 0.5, 0.6, 0.55, 0.7, 0.85, 0.95]} />
        <StatCard label="Active users" value="28.4K" delta="+8%" icon={Users} sparkline={[0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8]} />
        <StatCard label="New listings" value="1,847" delta="+312" icon={Boxes} sparkline={[0.3, 0.4, 0.5, 0.55, 0.6, 0.7, 0.85]} />
        <StatCard label="Dispute rate" value="0.4%" delta="-0.1%" icon={ShieldCheck} positive sparkline={[0.6, 0.55, 0.5, 0.45, 0.4, 0.35]} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-heading font-semibold">Revenue trend</h3>
              <p className="text-xs text-muted-foreground">Gross merchandise value · last 7 months</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-emerald-accent/15 text-emerald-700 border-0">
                <TrendingUp className="h-3 w-3 mr-1" /> +86% YTD
              </Badge>
            </div>
          </div>
          <div className="h-56 flex items-end gap-3">
            {revenueData.map((d, i) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="text-[10px] font-price font-semibold text-muted-foreground">
                  ${d.value}K
                </div>
                <div
                  className="w-full bg-gradient-to-t from-royal to-royal/60 rounded-t-md transition-all hover:from-royal hover:to-royal"
                  style={{ height: `${(d.value / 60) * 180}px` }}
                />
                <span className="text-[10px] text-muted-foreground">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="p-6 rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-semibold">Recent activity</h3>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="space-y-3 max-h-72 overflow-y-auto thin-scrollbar -mr-2 pr-2">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-2.5 text-sm">
                <div className={cn(
                  "h-7 w-7 rounded-lg grid place-items-center shrink-0",
                  a.type === "order" && "bg-emerald-accent/15 text-emerald-700",
                  a.type === "seller" && "bg-royal/15 text-royal",
                  a.type === "flag" && "bg-amber-500/15 text-amber-700",
                  a.type === "ticket" && "bg-red-500/15 text-red-600",
                  a.type === "refund" && "bg-purple-500/15 text-purple-700",
                  a.type === "user" && "bg-foreground/10 text-foreground"
                )}>
                  {a.type === "order" && <ShoppingCart className="h-3.5 w-3.5" />}
                  {a.type === "seller" && <ShieldCheck className="h-3.5 w-3.5" />}
                  {a.type === "flag" && <AlertTriangle className="h-3.5 w-3.5" />}
                  {a.type === "ticket" && <HeadphonesIcon className="h-3.5 w-3.5" />}
                  {a.type === "refund" && <CreditCard className="h-3.5 w-3.5" />}
                  {a.type === "user" && <Users className="h-3.5 w-3.5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs leading-snug">{a.text}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top categories */}
        <div className="p-6 rounded-2xl border border-border bg-card">
          <h3 className="font-heading font-semibold mb-4">Top categories by revenue</h3>
          <div className="space-y-3">
            {[...adminCategories].sort((a, b) => b.revenue - a.revenue).slice(0, 5).map((c) => (
              <div key={c.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium">{c.name}</span>
                  <span className="font-price font-bold">${(c.revenue / 1000).toFixed(0)}K</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-royal to-emerald-accent"
                    style={{ width: `${(c.revenue / 524000) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System health */}
        <div className="p-6 rounded-2xl border border-border bg-gradient-to-br from-foreground to-foreground/90 text-white">
          <h3 className="font-heading font-semibold mb-4">Platform health</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Uptime", value: "99.98%", icon: Activity },
              { label: "Avg. response", value: "184ms", icon: TrendingUp },
              { label: "Auth queue", value: "4 items", icon: ShieldCheck },
              { label: "Open disputes", value: "12", icon: AlertTriangle },
            ].map((s) => (
              <div key={s.label} className="p-3 rounded-xl glass border-white/10">
                <s.icon className="h-4 w-4 text-emerald-accent mb-2" />
                <div className="font-price text-lg font-bold">{s.value}</div>
                <div className="text-[10px] text-white/60">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white/60">All systems</span>
              <Badge className="bg-emerald-accent/20 text-emerald-300 border-0">Operational</Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Users ---------- */

function UsersSection() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Buyer", "Seller", "Admin", "Active", "Suspended", "Pending"];
  const filtered = adminUsers.filter((u) => {
    if (filter === "All") return true;
    if (["Buyer", "Seller", "Admin"].includes(filter)) return u.role === filter;
    return u.status === filter;
  });

  return (
    <div>
      <SectionHeader
        title="User management"
        description={`${adminUsers.length.toLocaleString()} users registered · ${adminUsers.filter(u => u.status === "Active").length} active`}
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="rounded-lg">
              <Filter className="h-4 w-4 mr-2" /> Filter
            </Button>
            <Button size="sm" className="rounded-lg">
              <Plus className="h-4 w-4 mr-2" /> Invite user
            </Button>
          </div>
        }
      />

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3 mb-4">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "shrink-0 px-3 h-8 rounded-full text-xs font-medium border transition-all",
              filter === f
                ? "bg-foreground text-background border-foreground"
                : "bg-card text-foreground/70 border-border hover:border-foreground/30"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto thin-scrollbar">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left px-4 py-3 font-medium">User</th>
                <th className="text-left px-4 py-3 font-medium">Role</th>
                <th className="text-left px-4 py-3 font-medium">Status</th>
                <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">Joined</th>
                <th className="text-right px-4 py-3 font-medium hidden md:table-cell">Orders</th>
                <th className="text-right px-4 py-3 font-medium hidden md:table-cell">Spent</th>
                <th className="text-right px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-gradient-to-br from-royal to-emerald-accent text-white text-xs">
                          {u.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="font-medium text-sm truncate">{u.name}</div>
                        <div className="text-xs text-muted-foreground truncate">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="text-[10px]">{u.role}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge className={cn("border-0 text-[10px]", statusVariants[u.status])}>
                      {u.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground hidden sm:table-cell">{u.joined}</td>
                  <td className="px-4 py-3 text-right font-price font-medium hidden md:table-cell">{u.orders}</td>
                  <td className="px-4 py-3 text-right font-price font-medium hidden md:table-cell">
                    {u.spent > 0 ? `$${u.spent.toLocaleString()}` : "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------- Sellers ---------- */

function SellersSection() {
  return (
    <div>
      <SectionHeader
        title="Seller approvals"
        description={`${sellerApprovals.length} applications awaiting review`}
        action={
          <Button variant="outline" size="sm" className="rounded-lg">
            <Download className="h-4 w-4 mr-2" /> Export
          </Button>
        }
      />

      <div className="grid lg:grid-cols-2 gap-4">
        {sellerApprovals.map((s) => (
          <div key={s.id} className="p-5 rounded-2xl border border-border bg-card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-gradient-to-br from-royal to-emerald-accent text-white">
                    {s.storeName.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-heading font-semibold">{s.storeName}</div>
                  <div className="text-xs text-muted-foreground">{s.applicant} · {s.email}</div>
                </div>
              </div>
              <Badge className="bg-amber-500/15 text-amber-700 border-0">
                <Clock className="h-3 w-3 mr-1" /> {s.appliedAt}
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="p-2.5 rounded-lg bg-muted/40">
                <div className="text-[10px] text-muted-foreground uppercase">Category</div>
                <div className="text-xs font-medium mt-0.5">{s.category}</div>
              </div>
              <div className="p-2.5 rounded-lg bg-muted/40">
                <div className="text-[10px] text-muted-foreground uppercase">Documents</div>
                <div className="text-xs font-medium mt-0.5">{s.documents} files</div>
              </div>
              <div className="p-2.5 rounded-lg bg-muted/40">
                <div className="text-[10px] text-muted-foreground uppercase">Trust score</div>
                <div className="text-xs font-price font-bold mt-0.5 text-emerald-700">{s.trustScore}/100</div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                <span>Verification progress</span>
                <span>{s.trustScore}%</span>
              </div>
              <Progress value={s.trustScore} className="h-1.5" />
            </div>

            <div className="flex gap-2">
              <Button size="sm" className="rounded-lg flex-1 bg-emerald-accent hover:bg-emerald-accent/90">
                <CheckCircle2 className="h-4 w-4 mr-1.5" /> Approve
              </Button>
              <Button size="sm" variant="outline" className="rounded-lg">
                <Eye className="h-4 w-4 mr-1.5" /> Review
              </Button>
              <Button size="sm" variant="outline" className="rounded-lg text-red-600 hover:bg-red-500/10">
                <XCircle className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Moderation ---------- */

function ModerationSection() {
  return (
    <div>
      <SectionHeader
        title="Product moderation"
        description={`${moderationItems.length} items flagged for review`}
      />

      <div className="space-y-3">
        {moderationItems.map((m) => (
          <div key={m.id} className="p-4 rounded-2xl border border-border bg-card flex items-center gap-4">
            <img
              src={m.image}
              alt={m.productTitle}
              className="h-16 w-16 rounded-xl object-cover bg-muted shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-royal">{m.brand}</span>
                {m.flagCount > 0 && (
                  <Badge className="bg-red-500/15 text-red-600 border-0 text-[10px]">
                    <AlertTriangle className="h-3 w-3 mr-1" /> {m.flagCount} flags
                  </Badge>
                )}
              </div>
              <div className="font-medium text-sm truncate">{m.productTitle}</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                by {m.seller} · listed {m.listedAt}
              </div>
              <div className="text-xs text-amber-700 mt-1">Reason: {m.reason}</div>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button size="sm" variant="outline" className="rounded-lg">
                <Eye className="h-4 w-4 mr-1.5" /> View
              </Button>
              <Button size="sm" className="rounded-lg bg-emerald-accent hover:bg-emerald-accent/90">
                <CheckCircle2 className="h-4 w-4 mr-1.5" /> Approve
              </Button>
              <Button size="sm" variant="outline" className="rounded-lg text-red-600 hover:bg-red-500/10">
                <XCircle className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Orders ---------- */

function OrdersSection() {
  return (
    <div>
      <SectionHeader
        title="Orders"
        description="All marketplace transactions across the platform"
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="rounded-lg">
              <Download className="h-4 w-4 mr-2" /> Export CSV
            </Button>
          </div>
        }
      />

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto thin-scrollbar">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Order ID</th>
                <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Buyer</th>
                <th className="text-left px-4 py-3 font-medium hidden lg:table-cell">Seller</th>
                <th className="text-right px-4 py-3 font-medium">Total</th>
                <th className="text-left px-4 py-3 font-medium">Status</th>
                <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">Payment</th>
                <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {adminOrders.map((o) => (
                <tr key={o.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs font-medium">{o.id}</td>
                  <td className="px-4 py-3 hidden md:table-cell">{o.buyer}</td>
                  <td className="px-4 py-3 text-muted-foreground hidden lg:table-cell">{o.seller}</td>
                  <td className="px-4 py-3 text-right font-price font-bold">${o.total.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <Badge className={cn("border-0 text-[10px]", statusVariants[o.status])}>
                      {o.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs hidden sm:table-cell">{o.payment}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground hidden md:table-cell">{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------- Payments ---------- */

function PaymentsSection() {
  const stats = [
    { label: "Processed (30d)", value: "$487,420", delta: "+22%", icon: DollarSign },
    { label: "Pending payouts", value: "$28,140", delta: "5 sellers", icon: Clock },
    { label: "Refunds (30d)", value: "$4,210", delta: "8 cases", icon: CreditCard },
    { label: "Escrow held", value: "$94,820", delta: "147 orders", icon: ShieldCheck },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Payments & payouts"
        description="Monitor transactions, refunds, and seller payouts"
        action={
          <Button size="sm" className="rounded-lg">
            <Plus className="h-4 w-4 mr-2" /> New payout
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="p-5 rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between mb-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-royal/10 to-emerald-accent/10 grid place-items-center">
                <s.icon className="h-5 w-5 text-royal" />
              </div>
            </div>
            <div className="font-price text-2xl font-bold">{s.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            <div className="text-[11px] text-emerald-700 mt-2">{s.delta}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-border bg-card">
          <h3 className="font-heading font-semibold mb-4">Pending seller payouts</h3>
          <div className="space-y-3">
            {[
              { seller: "SoleArchive Store", amount: 1284.50, method: "Bank transfer", requested: "1 hour ago" },
              { seller: "LuxVault", amount: 4870.00, method: "PayPal", requested: "3 hours ago" },
              { seller: "HypeHaus", amount: 842.20, method: "Bank transfer", requested: "6 hours ago" },
              { seller: "TimeKeepers", amount: 11200.00, method: "Wire", requested: "1 day ago" },
            ].map((p) => (
              <div key={p.seller} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-gradient-to-br from-royal to-emerald-accent text-white text-xs">
                    {p.seller.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{p.seller}</div>
                  <div className="text-[10px] text-muted-foreground">{p.method} · {p.requested}</div>
                </div>
                <div className="font-price font-bold text-sm">${p.amount.toLocaleString()}</div>
                <Button size="sm" className="rounded-lg h-7 text-xs">Pay</Button>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-border bg-card">
          <h3 className="font-heading font-semibold mb-4">Recent refunds</h3>
          <div className="space-y-3">
            {[
              { order: "ORD-7836", buyer: "Alex Carter", amount: 1450.00, reason: "Not as described", status: "Completed" },
              { order: "ORD-7821", buyer: "Sofia Rossi", amount: 89.00, reason: "Wrong size", status: "Completed" },
              { order: "ORD-7837", buyer: "Luca Romano", amount: 11200.00, reason: "Disputed", status: "Pending" },
              { order: "ORD-7815", buyer: "Priya Kapoor", amount: 219.00, reason: "Late delivery", status: "Completed" },
            ].map((r) => (
              <div key={r.order} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                <div className="h-9 w-9 rounded-lg bg-red-500/15 grid place-items-center">
                  <CreditCard className="h-4 w-4 text-red-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium">{r.order}</div>
                  <div className="text-[10px] text-muted-foreground">{r.buyer} · {r.reason}</div>
                </div>
                <div className="text-right">
                  <div className="font-price font-bold text-sm text-red-600">-${r.amount.toLocaleString()}</div>
                  <Badge className={cn("border-0 text-[9px]", r.status === "Completed" ? "bg-emerald-accent/15 text-emerald-700" : "bg-amber-500/15 text-amber-700")}>
                    {r.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Coupons ---------- */

function CouponsSection() {
  return (
    <div>
      <SectionHeader
        title="Coupons & promotions"
        description="Create and manage discount codes"
        action={
          <Button size="sm" className="rounded-lg">
            <Plus className="h-4 w-4 mr-2" /> New coupon
          </Button>
        }
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {adminCoupons.map((c) => (
          <div key={c.code} className="p-5 rounded-2xl border border-border bg-card relative overflow-hidden">
            {c.status === "Active" && (
              <div className="absolute top-0 right-0 h-20 w-20 bg-emerald-accent/10 rounded-bl-full" />
            )}
            <div className="relative">
              <div className="flex items-center justify-between mb-3">
                <div className="font-mono font-bold text-base bg-foreground text-background px-2.5 py-1 rounded">
                  {c.code}
                </div>
                <Badge className={cn("border-0 text-[10px]", statusVariants[c.status])}>
                  {c.status}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{c.description}</p>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="text-muted-foreground">Discount</div>
                  <div className="font-price font-bold text-base">{c.discount}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Uses</div>
                  <div className="font-price font-bold text-base">
                    {c.uses}{c.maxUses ? ` / ${c.maxUses}` : ""}
                  </div>
                </div>
                <div className="col-span-2">
                  <div className="text-muted-foreground">Expires</div>
                  <div className="font-medium">{c.expiresAt}</div>
                </div>
              </div>
              {c.maxUses && (
                <div className="mt-4">
                  <Progress value={(c.uses / c.maxUses) * 100} className="h-1.5" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Categories ---------- */

function CategoriesSection() {
  return (
    <div>
      <SectionHeader
        title="Categories"
        description="Manage marketplace categories"
        action={
          <Button size="sm" className="rounded-lg">
            <Plus className="h-4 w-4 mr-2" /> Add category
          </Button>
        }
      />

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto thin-scrollbar">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Category</th>
                <th className="text-right px-4 py-3 font-medium">Products</th>
                <th className="text-right px-4 py-3 font-medium">Revenue</th>
                <th className="text-right px-4 py-3 font-medium">Growth</th>
                <th className="text-right px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {adminCategories.map((c) => (
                <tr key={c.name} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">{c.name}</td>
                  <td className="px-4 py-3 text-right font-price">{c.products.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-price font-bold">${c.revenue.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right">
                    <Badge className={cn("border-0 text-[10px]", c.growth >= 0 ? "bg-emerald-accent/15 text-emerald-700" : "bg-red-500/15 text-red-600")}>
                      {c.growth >= 0 ? "+" : ""}{c.growth}%
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------- Brands ---------- */

function BrandsSection() {
  return (
    <div>
      <SectionHeader
        title="Brands"
        description="Manage brand directory and partnerships"
        action={
          <Button size="sm" className="rounded-lg">
            <Plus className="h-4 w-4 mr-2" /> Add brand
          </Button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {adminBrands.map((b) => (
          <div key={b.name} className="p-5 rounded-2xl border border-border bg-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-royal/15 to-emerald-accent/15 grid place-items-center font-heading font-bold">
                {b.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="font-heading font-semibold text-sm truncate">{b.name}</div>
                <div className="text-[10px] text-muted-foreground">{b.listings.toLocaleString()} listings</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <div className="text-muted-foreground">Revenue</div>
                <div className="font-price font-bold">${(b.revenue / 1000).toFixed(0)}K</div>
              </div>
              <div>
                <div className="text-muted-foreground">Growth</div>
                <div className={cn("font-price font-bold", b.growth >= 0 ? "text-emerald-700" : "text-red-600")}>
                  {b.growth >= 0 ? "+" : ""}{b.growth}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Reports ---------- */

function ReportsSection() {
  const reports = [
    { name: "Monthly GMV summary", period: "July 2026", size: "2.4 MB", icon: DollarSign },
    { name: "User acquisition report", period: "Q3 2026", size: "1.8 MB", icon: Users },
    { name: "Seller performance", period: "Last 30 days", size: "3.1 MB", icon: ShieldCheck },
    { name: "Authentication queue", period: "Last 7 days", size: "640 KB", icon: Boxes },
    { name: "Refund & dispute log", period: "Last 90 days", size: "1.2 MB", icon: AlertTriangle },
    { name: "Top-performing products", period: "July 2026", size: "920 KB", icon: TrendingUp },
    { name: "Sustainability impact", period: "YTD 2026", size: "1.5 MB", icon: Activity },
    { name: "Tax & compliance", period: "Q2 2026", size: "4.2 MB", icon: FileText },
  ];

  return (
    <div>
      <SectionHeader
        title="Reports"
        description="Generate and download marketplace reports"
        action={
          <Button size="sm" className="rounded-lg">
            <Plus className="h-4 w-4 mr-2" /> Schedule report
          </Button>
        }
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((r) => (
          <div key={r.name} className="p-5 rounded-2xl border border-border bg-card hover:shadow-premium transition-all group">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-royal/10 to-emerald-accent/10 grid place-items-center shrink-0">
                <r.icon className="h-5 w-5 text-royal" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-heading font-semibold text-sm">{r.name}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{r.period} · {r.size}</div>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm" className="rounded-lg flex-1 text-xs">
                <Eye className="h-3.5 w-3.5 mr-1.5" /> Preview
              </Button>
              <Button variant="outline" size="sm" className="rounded-lg flex-1 text-xs">
                <Download className="h-3.5 w-3.5 mr-1.5" /> Download
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Support ---------- */

function SupportSection() {
  return (
    <div>
      <SectionHeader
        title="Customer support"
        description={`${supportTickets.filter(t => t.status === "Open").length} open tickets · ${supportTickets.filter(t => t.priority === "Urgent").length} urgent`}
      />

      <div className="space-y-3">
        {supportTickets.map((t) => (
          <div key={t.id} className="p-4 rounded-2xl border border-border bg-card hover:shadow-premium transition-all">
            <div className="flex items-start gap-4">
              <div className={cn(
                "h-10 w-10 rounded-lg grid place-items-center shrink-0",
                t.priority === "Urgent" && "bg-red-500/15 text-red-600",
                t.priority === "High" && "bg-amber-500/15 text-amber-700",
                t.priority === "Medium" && "bg-royal/15 text-royal",
                t.priority === "Low" && "bg-muted text-muted-foreground"
              )}>
                <HeadphonesIcon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-mono text-xs text-muted-foreground">{t.id}</span>
                  <Badge className={cn("border-0 text-[10px]", priorityVariants[t.priority])}>{t.priority}</Badge>
                  <Badge className={cn("border-0 text-[10px]", statusVariants[t.status])}>{t.status}</Badge>
                  <Badge variant="outline" className="text-[10px]">{t.category}</Badge>
                </div>
                <div className="font-medium text-sm">{t.subject}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {t.user} · updated {t.updatedAt}
                </div>
              </div>
              <Button variant="outline" size="sm" className="rounded-lg shrink-0">
                Open <ChevronRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Settings ---------- */

function SettingsSection() {
  return (
    <div className="max-w-3xl">
      <SectionHeader
        title="Settings"
        description="Manage marketplace configuration"
      />

      <div className="space-y-6">
        <div className="p-6 rounded-2xl border border-border bg-card">
          <h3 className="font-heading font-semibold mb-4">Marketplace</h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium">Platform name</label>
              <Input defaultValue="Drip Again" className="mt-1.5" />
            </div>
            <div>
              <label className="text-xs font-medium">Support email</label>
              <Input defaultValue="support@dripagain.com" className="mt-1.5" />
            </div>
            <div>
              <label className="text-xs font-medium">Seller fee (%)</label>
              <Input type="number" defaultValue="8" className="mt-1.5" />
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-border bg-card">
          <h3 className="font-heading font-semibold mb-4">Feature flags</h3>
          <div className="space-y-3">
            {[
              { label: "Enable new seller signups", enabled: true },
              { label: "Auto-approve listings under $100", enabled: false },
              { label: "Require authentication for luxury items", enabled: true },
              { label: "Enable live chat support", enabled: true },
              { label: "Allow BNPL (Buy Now Pay Later)", enabled: true },
            ].map((f) => (
              <div key={f.label} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <span className="text-sm">{f.label}</span>
                <button
                  className={cn(
                    "relative h-6 w-11 rounded-full transition-colors",
                    f.enabled ? "bg-emerald-accent" : "bg-muted-foreground/30"
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
                      f.enabled ? "translate-x-5" : "translate-x-0.5"
                    )}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-red-500/20 bg-red-500/[0.03]">
          <h3 className="font-heading font-semibold mb-2 text-red-600">Danger zone</h3>
          <p className="text-xs text-muted-foreground mb-4">
            These actions are irreversible. Proceed with caution.
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" size="sm" className="rounded-lg text-red-600 border-red-500/30 hover:bg-red-500/10">
              Pause marketplace
            </Button>
            <Button variant="outline" size="sm" className="rounded-lg text-red-600 border-red-500/30 hover:bg-red-500/10">
              Clear all sessions
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
