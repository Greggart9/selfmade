import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/storefront/Header";
import { Footer } from "@/components/storefront/Footer";
import { CartDrawer } from "@/components/storefront/CartDrawer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SELFMADE | 101 Limited Streetwear & Cultural Drops",
  description:
    "There is only ever 101 pieces made. We do not restock. London cultural streetwear, limited edition capsules, and creative advisory.",
  openGraph: {
    title: "SELFMADE | 101 Limited Streetwear",
    description: "Strictly 101 individually numbered pieces per edition. No restocks.",
    url: "https://selfmade101.xyz",
    siteName: "SELFMADE 101",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-black font-sans">
        <CartProvider>
          <Header />
          <CartDrawer />
          <div className="flex-1">{children}</div>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
