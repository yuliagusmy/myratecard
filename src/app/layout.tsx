import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Fraunces,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "MyRateCard | Halaman Rate Card & Media Kit Gratis untuk KOL Indonesia",
    template: "%s | MyRateCard",
  },
  description:
    "Buat halaman rate card dan media kit profesional dengan kalkulator paket, tombol pesan WhatsApp, dan ekspor PDF A4 di myratecard.web.id.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://myratecard.web.id"
  ),
  openGraph: {
    title: "MyRateCard | Rate Card & Media Kit Gratis untuk KOL Indonesia",
    description:
      "Satu link rate card rapi dengan 10 tema KOL, kalkulator estimasi WhatsApp, dan ekspor PDF A4.",
    url: "https://myratecard.web.id",
    siteName: "MyRateCard",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MyRateCard | Rate Card & Media Kit Gratis untuk KOL Indonesia",
    description:
      "Satu link rate card rapi dengan 10 tema KOL, kalkulator estimasi WhatsApp, dan ekspor PDF A4.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${cormorantGaramond.variable} ${fraunces.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#F8F7F4] text-[#141413]">
        {children}
      </body>
    </html>
  );
}
