import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { ColorwayProvider } from "@/context/ColorwayContext";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { CartDrawer } from "@/components/ui/CartDrawer";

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
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Host+Grotesk:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--color-background)] text-[var(--color-text-primary)] font-sans selection:bg-[var(--color-brand-primary)] selection:text-[var(--color-text-light)]">
        <ColorwayProvider>
          <CartProvider>
            <WishlistProvider>
              <Navbar />
              <CartDrawer />
              <main className="flex-1">{children}</main>
              <Footer />
            </WishlistProvider>
          </CartProvider>
        </ColorwayProvider>
      </body>
    </html>
  );
}
