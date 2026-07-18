import type { Metadata } from "next";
import { Poppins, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Drip Again — Premium Fashion. Worn Once. Loved Again.",
  description:
    "Drip Again is the premium second-hand fashion marketplace. Buy and sell authenticated pre-owned clothing, sneakers, bags, and streetwear. Buy. Sell. Repeat.",
  keywords: [
    "Drip Again",
    "second-hand fashion",
    "pre-owned clothing",
    "luxury resale",
    "streetwear marketplace",
    "sustainable fashion",
    "authenticated sneakers",
    "designer bags",
    "vintage clothing",
    "buy sell repeat",
  ],
  authors: [{ name: "Drip Again" }],
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  openGraph: {
    title: "Drip Again — Premium Fashion. Worn Once. Loved Again.",
    description:
      "Buy and sell authenticated pre-owned fashion. Save money, reduce waste, refresh your wardrobe. Buy. Sell. Repeat.",
    url: "https://dripgain.com",
    siteName: "Drip Again",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Drip Again — Premium Fashion. Worn Once. Loved Again.",
    description:
      "Buy and sell authenticated pre-owned fashion. Save money, reduce waste, refresh your wardrobe. Buy. Sell. Repeat.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${inter.variable} ${spaceGrotesk.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
        <SonnerToaster />
      </body>
    </html>
  );
}
