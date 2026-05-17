import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOVARA Automation",
  description: "Industrial Tech Premium website for automation solutions"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
