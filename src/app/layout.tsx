import "@fontsource/andika/400.css";
import "@fontsource/andika/700.css";
import "@fontsource/baloo-2/400.css";
import "@fontsource/baloo-2/700.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Học Tiểu học",
  description: "Toán, Tiếng Việt và Tiếng Anh cho học sinh lớp 1 và lớp 3.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
