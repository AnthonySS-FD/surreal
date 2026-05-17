import type { Metadata, Viewport } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageLoader from "@/components/ui/PageLoader";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1e223d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://surreal.studio"),
  title: {
    default: "Surreal — Agencia Creativa",
    template: "%s · Surreal",
  },
  description:
    "La creatividad debe sentirse antes de explicarse. Identidad de marca, diseño editorial, estrategia creativa y contenido visual.",
  keywords: [
    "agencia creativa",
    "diseño",
    "branding",
    "identidad de marca",
    "Surreal",
    "diseño editorial",
    "estrategia creativa",
  ],
  authors: [{ name: "Surreal Agencia Creativa" }],
  openGraph: {
    title: "Surreal — Agencia Creativa",
    description: "La creatividad debe sentirse antes de explicarse.",
    type: "website",
    locale: "es_ES",
    siteName: "Surreal",
  },
  twitter: {
    card: "summary_large_image",
    title: "Surreal — Agencia Creativa",
    description: "La creatividad debe sentirse antes de explicarse.",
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
    <html lang="es" className={`${poppins.variable} ${jetbrains.variable}`}>
      <body className="font-poppins antialiased bg-surreal-navy text-white">
        <PageLoader />
        <CustomCursor />
        <SmoothScrollProvider>
          <Navbar />
          {children}
          <Footer />
          <WhatsAppButton />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
