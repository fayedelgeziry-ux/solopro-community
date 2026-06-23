import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const siteTitle = "SoloPro — مجتمع المهنيين الرقميين العرب";
const siteDescription = "سواء أردت العمل الحر أو وظيفة عن بُعد — مجتمع يمنحك المهارات والخطة والفرص الحقيقية مع شركات عالمية.";
const siteUrl = "https://solopro.community";

export const metadata: Metadata = {
  icons: { icon: "/favicon.ico" },
  title: siteTitle,
  description: siteDescription,
  keywords: "مستقل, عمل حر, وظيفة عن بعد, Upwork, مجتمع, فريلانسر, عربي, remote work",
  openGraph: {
    type: "website",
    locale: "ar_AR",
    url: siteUrl,
    siteName: "SoloPro",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: `${siteUrl}/solopro-og.png`, width: 1200, height: 630, alt: "SoloPro" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [`${siteUrl}/solopro-og.png`],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
