import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Workspace Builder — monis.rent",
  description:
    "Design your dream office in Bali. Rent desks, chairs, monitors and more — delivered and set up for you.",
  keywords: [
    "Bali office rental",
    "workspace rental",
    "digital nomad",
    "monis.rent",
  ],
  openGraph: {
    title: "Workspace Builder — monis.rent",
    description: "Design your dream office in Bali.",
    siteName: "monis.rent",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-[var(--font-inter)] antialiased">{children}</body>
    </html>
  );
}
