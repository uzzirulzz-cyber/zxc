// Drip Again admin dashboard mock data

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: "Buyer" | "Seller" | "Admin";
  status: "Active" | "Suspended" | "Pending";
  joined: string;
  orders: number;
  spent: number;
  avatar: string;
};

export type SellerApproval = {
  id: string;
  storeName: string;
  applicant: string;
  email: string;
  category: string;
  appliedAt: string;
  documents: number;
  trustScore: number;
};

export type ModerationItem = {
  id: string;
  productTitle: string;
  brand: string;
  seller: string;
  listedAt: string;
  reason: string;
  flagCount: number;
  image: string;
};

export type AdminOrder = {
  id: string;
  buyer: string;
  seller: string;
  total: number;
  status: "Pending" | "Paid" | "Shipped" | "Delivered" | "Refunded" | "Disputed";
  date: string;
  payment: string;
};

export type SupportTicket = {
  id: string;
  subject: string;
  user: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  status: "Open" | "Pending" | "Resolved";
  updatedAt: string;
  category: string;
};

export const adminUsers: AdminUser[] = [
  { id: "u1", name: "Alex Carter", email: "alex.c@email.com", role: "Buyer", status: "Active", joined: "Mar 2024", orders: 14, spent: 1284.5, avatar: "AC" },
  { id: "u2", name: "SoleArchive Store", email: "hello@solearchive.com", role: "Seller", status: "Active", joined: "Jan 2024", orders: 240, spent: 0, avatar: "SA" },
  { id: "u3", name: "Priya Kapoor", email: "priya.k@email.com", role: "Buyer", status: "Active", joined: "Apr 2024", orders: 8, spent: 642.0, avatar: "PK" },
  { id: "u4", name: "LuxVault", email: "team@luxvault.com", role: "Seller", status: "Active", joined: "Dec 2023", orders: 540, spent: 0, avatar: "LV" },
  { id: "u5", name: "Marcus Thompson", email: "marcus.t@email.com", role: "Buyer", status: "Suspended", joined: "Feb 2024", orders: 3, spent: 89.0, avatar: "MT" },
  { id: "u6", name: "HypeHaus", email: "support@hypehaus.com", role: "Seller", status: "Active", joined: "Nov 2023", orders: 870, spent: 0, avatar: "HH" },
  { id: "u7", name: "Sofia Rossi", email: "sofia.r@email.com", role: "Buyer", status: "Active", joined: "May 2024", orders: 22, spent: 1840.0, avatar: "SR" },
  { id: "u8", name: "ThriftHub NYC", email: "team@thrifthub.com", role: "Seller", status: "Pending", joined: "Jul 2024", orders: 0, spent: 0, avatar: "TH" },
  { id: "u9", name: "Luca Romano", email: "luca.r@email.com", role: "Buyer", status: "Active", joined: "Jun 2024", orders: 6, spent: 412.5, avatar: "LR" },
  { id: "u10", name: "TimeKeepers", email: "team@timekeepers.com", role: "Seller", status: "Active", joined: "Oct 2023", orders: 95, spent: 0, avatar: "TK" },
];

export const sellerApprovals: SellerApproval[] = [
  { id: "sa1", storeName: "VintageVault", applicant: "Emma Wilson", email: "emma@vintagevault.com", category: "Vintage", appliedAt: "2 hours ago", documents: 5, trustScore: 92 },
  { id: "sa2", storeName: "ThriftHub NYC", applicant: "James Lee", email: "team@thrifthub.com", category: "Streetwear", appliedAt: "4 hours ago", documents: 4, trustScore: 78 },
  { id: "sa3", storeName: "DenimDoctor", applicant: "Olivia Brown", email: "olivia@denimdoctor.com", category: "Men's Clothing", appliedAt: "6 hours ago", documents: 6, trustScore: 88 },
  { id: "sa4", storeName: "RetroRack", applicant: "Noah Davis", email: "noah@retrorack.com", category: "Vintage", appliedAt: "8 hours ago", documents: 3, trustScore: 71 },
  { id: "sa5", storeName: "ClosetEdit", applicant: "Ava Martinez", email: "ava@closetedit.com", category: "Women's Clothing", appliedAt: "12 hours ago", documents: 5, trustScore: 85 },
];

export const moderationItems: ModerationItem[] = [
  { id: "m1", productTitle: "Louis Vuitton Keepall 55", brand: "Louis Vuitton", seller: "LuxVault", listedAt: "4 hours ago", reason: "Authenticity review", flagCount: 0, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=200&h=200&q=80" },
  { id: "m2", productTitle: "Rolex Daytona Cosmograph", brand: "Gucci", seller: "TimeKeepers", listedAt: "6 hours ago", reason: "Price verification", flagCount: 2, image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=200&h=200&q=80" },
  { id: "m3", productTitle: "Supreme Box Logo Tee FW22", brand: "Supreme", seller: "HypeHaus", listedAt: "8 hours ago", reason: "Image quality", flagCount: 1, image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=200&h=200&q=80" },
  { id: "m4", productTitle: "Hermès Birkin 30 Togo", brand: "Gucci", seller: "LuxVault", listedAt: "1 day ago", reason: "Authenticity review", flagCount: 0, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=200&h=200&q=80" },
];

export const adminOrders: AdminOrder[] = [
  { id: "ORD-7841", buyer: "Alex Carter", seller: "SoleArchive Store", total: 219.0, status: "Shipped", date: "2026-07-18", payment: "Visa" },
  { id: "ORD-7840", buyer: "Priya Kapoor", seller: "LuxVault", total: 1590.0, status: "Paid", date: "2026-07-18", payment: "Apple Pay" },
  { id: "ORD-7839", buyer: "Marcus Thompson", seller: "DenimDoctor", total: 49.0, status: "Delivered", date: "2026-07-17", payment: "PayPal" },
  { id: "ORD-7838", buyer: "Sofia Rossi", seller: "HypeHaus", total: 289.0, status: "Pending", date: "2026-07-17", payment: "Mastercard" },
  { id: "ORD-7837", buyer: "Luca Romano", seller: "TimeKeepers", total: 11200.0, status: "Disputed", date: "2026-07-16", payment: "Bank Transfer" },
  { id: "ORD-7836", buyer: "Alex Carter", seller: "LuxVault", total: 1450.0, status: "Refunded", date: "2026-07-15", payment: "Visa" },
  { id: "ORD-7835", buyer: "Priya Kapoor", seller: "HypeHaus", total: 89.0, status: "Delivered", date: "2026-07-15", payment: "Google Pay" },
  { id: "ORD-7834", buyer: "Sofia Rossi", seller: "ClosetEdit", total: 44.0, status: "Shipped", date: "2026-07-14", payment: "Visa" },
];

export const supportTickets: SupportTicket[] = [
  { id: "TKT-302", subject: "Item not as described — Balenciaga Triple S", user: "Marcus Thompson", priority: "High", status: "Open", updatedAt: "1 hour ago", category: "Dispute" },
  { id: "TKT-301", subject: "Withdrawal pending for 3 days", user: "SoleArchive Store", priority: "Medium", status: "Pending", updatedAt: "3 hours ago", category: "Payments" },
  { id: "TKT-300", subject: "Cannot upload product photos", user: "ClosetEdit", priority: "Medium", status: "Open", updatedAt: "5 hours ago", category: "Technical" },
  { id: "TKT-299", subject: "Requesting seller verification badge", user: "RetroRack", priority: "Low", status: "Pending", updatedAt: "8 hours ago", category: "Account" },
  { id: "TKT-298", subject: "Refund not received after 7 days", user: "Alex Carter", priority: "Urgent", status: "Open", updatedAt: "12 hours ago", category: "Payments" },
  { id: "TKT-297", subject: "How to change store name?", user: "HypeHaus", priority: "Low", status: "Resolved", updatedAt: "1 day ago", category: "Account" },
];

export const adminCategories = [
  { name: "Sneakers", products: 3214, revenue: 284000, growth: 18 },
  { name: "Streetwear", products: 4587, revenue: 198000, growth: 24 },
  { name: "Bags", products: 2180, revenue: 412000, growth: 12 },
  { name: "Women's Clothing", products: 12480, revenue: 156000, growth: 8 },
  { name: "Men's Clothing", products: 8421, revenue: 134000, growth: 6 },
  { name: "Watches", products: 942, revenue: 387000, growth: 15 },
  { name: "Vintage", products: 2876, revenue: 98000, growth: 21 },
  { name: "Accessories", products: 6310, revenue: 76000, growth: 9 },
  { name: "Shoes", products: 5630, revenue: 89000, growth: 4 },
  { name: "Luxury Brands", products: 1521, revenue: 524000, growth: 17 },
];

export const adminBrands = [
  { name: "Nike", listings: 8420, revenue: 412000, growth: 22 },
  { name: "Adidas", listings: 6210, revenue: 286000, growth: 14 },
  { name: "Louis Vuitton", listings: 412, revenue: 524000, growth: 18 },
  { name: "Gucci", listings: 387, revenue: 487000, growth: 11 },
  { name: "Supreme", listings: 2184, revenue: 198000, growth: 27 },
  { name: "Balenciaga", listings: 198, revenue: 156000, growth: 9 },
  { name: "Levi's", listings: 3210, revenue: 89000, growth: 5 },
  { name: "Zara", listings: 4870, revenue: 67000, growth: 3 },
  { name: "H&M", listings: 5210, revenue: 54000, growth: -2 },
  { name: "Uniqlo", listings: 3920, revenue: 71000, growth: 7 },
];

export const adminCoupons = [
  { code: "WELCOME10", description: "10% off first order", uses: 2840, maxUses: 5000, discount: "10%", status: "Active", expiresAt: "Dec 31, 2026" },
  { code: "SUMMER25", description: "25% off summer drops", uses: 1240, maxUses: 2000, discount: "25%", status: "Active", expiresAt: "Aug 31, 2026" },
  { code: "SELLERFEE0", description: "Zero seller fees for 30 days", uses: 412, maxUses: 1000, discount: "Fee waiver", status: "Active", expiresAt: "Sep 15, 2026" },
  { code: "VIP15", description: "15% off for Gold+ members", uses: 820, maxUses: null, discount: "15%", status: "Active", expiresAt: "—", },
  { code: "BLACKFRIDAY", description: "Black Friday 40% off", uses: 0, maxUses: 10000, discount: "40%", status: "Scheduled", expiresAt: "Nov 29, 2026" },
  { code: "SPRING20", description: "Spring sale 20% off", uses: 3210, maxUses: 3000, discount: "20%", status: "Expired", expiresAt: "Apr 30, 2026" },
];

export const revenueData = [
  { month: "Jan", value: 28 },
  { month: "Feb", value: 32 },
  { month: "Mar", value: 35 },
  { month: "Apr", value: 41 },
  { month: "May", value: 38 },
  { month: "Jun", value: 47 },
  { month: "Jul", value: 52 },
];

export const recentActivity = [
  { type: "order", text: "New order ORD-7841 from Alex Carter ($219)", time: "2 min ago" },
  { type: "seller", text: "VintageVault submitted seller verification", time: "12 min ago" },
  { type: "flag", text: "Supreme Box Logo Tee flagged for image quality", time: "28 min ago" },
  { type: "ticket", text: "Urgent support ticket TKT-298 opened", time: "45 min ago" },
  { type: "refund", text: "Refund processed for ORD-7836 ($1,450)", time: "1 hour ago" },
  { type: "user", text: "542 new user signups in the last hour", time: "1 hour ago" },
];
