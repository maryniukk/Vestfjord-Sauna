import type React from "react";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vestfjord Sauna",
  description: "Traditional warmth by Bergen's fjord",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-maxeville" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
