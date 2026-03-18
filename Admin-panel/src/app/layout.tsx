import type { Metadata } from "next";
import "./globals.css";
import { AppConvexProvider } from "@/components/ConvexProvider";

export const metadata: Metadata = {
  title: "Admin Panel | VegFru Store",
  description: "Unified analytics and management dashboard for VegFru Store operations.",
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
      <body className="antialiased flex min-h-screen overflow-hidden">
        <AppConvexProvider>{children}</AppConvexProvider>
      </body>
    </html>
  );
}
