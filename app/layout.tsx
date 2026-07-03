import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "REPLACE_SITE_TITLE",
    template: "%s | REPLACE_SITE_TITLE",
  },
  description: "REPLACE_SITE_DESCRIPTION",
  metadataBase: new URL("https://REPLACE_DOMAIN.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "REPLACE_SITE_TITLE",
    description: "REPLACE_SITE_DESCRIPTION",
    url: "https://REPLACE_DOMAIN.com",
    siteName: "REPLACE_SITE_TITLE",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
