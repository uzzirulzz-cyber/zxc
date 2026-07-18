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
  title: "DripAgain — Premium Fashion. Worn Once. Loved Again.",
  description:
    "Shop authenticated pre-owned fashion from top brands. Save money, reduce waste, and refresh your wardrobe on DripAgain — the premium second-hand fashion marketplace.",
  keywords: [
    "DripAgain",
    "second-hand fashion",
    "pre-owned clothing",
    "luxury resale",
    "streetwear marketplace",
    "sustainable fashion",
    "authenticated sneakers",
    "designer bags",
    "vintage clothing",
  ],
  authors: [{ name: "DripAgain" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "DripAgain — Premium Fashion. Worn Once. Loved Again.",
    description:
      "Shop authenticated pre-owned fashion from top brands. Save money, reduce waste, and refresh your wardrobe.",
    url: "https://dripagain.com",
    siteName: "DripAgain",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DripAgain — Premium Fashion. Worn Once. Loved Again.",
    description:
      "Shop authenticated pre-owned fashion from top brands. Save money, reduce waste, and refresh your wardrobe.",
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
