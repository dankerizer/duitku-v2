import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { ensureDefaultUser, seedCategories } from "@/lib/seed";

export const metadata: Metadata = {
  title: "Duitku v2 - Pengelola Keuangan Pribadi",
  description: "Kelola keuangan Anda dengan cerdas dan mudah bersama Duitku v2.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Inisialisasi data dasar secara global
  await ensureDefaultUser();
  await seedCategories();

  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
