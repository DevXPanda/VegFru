import type { Metadata } from "next";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";
import { AppConvexProvider } from "@/components/ConvexProvider";

export const metadata: Metadata = {
  title: "VegFru Store — Fresh Fruits & Vegetables | Farm to Table",
  description: "Discover the freshest organic fruits and vegetables delivered straight from local farms. Premium quality, naturally grown, sustainably sourced.",
  keywords: "fresh fruits, fresh vegetables, organic produce, fruit delivery, vegetable delivery, healthy food, farm fresh",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        <AppConvexProvider>
          <CartProvider>{children}</CartProvider>
        </AppConvexProvider>
      </body>
    </html>
  );
}
