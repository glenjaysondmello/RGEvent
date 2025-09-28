import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css"; //declare module "*.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import clsx from "clsx"; // For conditional class merging

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rgevents.com"), // Replace with your domain
  title: {
    default: "RG Events - High Performance UI/UX",
    template: "%s | RG Events",
  },
  description:
    "RG Events delivers high performance, beautiful UI, and a smooth experience for your events. Explore our services, gallery, and contact us.",
  openGraph: {
    title: "RG Events - High Performance UI/UX",
    description:
      "RG Events delivers high performance, beautiful UI, and a smooth experience for your events. Explore our services, gallery, and contact us.",
    url: "https://www.rgevents.com",
    siteName: "RG Events",
    images: [
      {
        url: "https://www.rgevents.com/og-image.jpg", // Replace with an actual OG image
        width: 1200,
        height: 630,
        alt: "RG Events Homepage",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RG Events - High Performance UI/UX",
    description:
      "RG Events delivers high performance, beautiful UI, and a smooth experience for your events. Explore our services, gallery, and contact us.",
    creator: "@rgevents", // Replace with your Twitter handle
    images: ["https://www.rgevents.com/twitter-image.jpg"], // Replace with an actual Twitter image
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png", // If you have one
  },
  manifest: "/site.webmanifest", // If you have one
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={clsx(inter.variable, jetBrainsMono.variable)}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
