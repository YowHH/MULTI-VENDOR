import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";

export const metadata: Metadata = {
  title: "MultiCart",
  description: "Multi-Vendor e-commerce website",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en">
      <body>{children}</body>
    </html>
  );
}
