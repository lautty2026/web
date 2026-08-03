import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://el-camino.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "El Camino — Simulador de carrera de futbolista",
    template: "%s · El Camino",
  },
  description:
    "Creá tu futbolista, debutá en el ascenso argentino y tomá decisión tras decisión hasta el retiro. Cada carrera es distinta, cada carrera es tuya.",
  openGraph: {
    title: "El Camino — Simulador de carrera de futbolista",
    description:
      "De las inferiores del ascenso a la gloria en Europa (o al olvido). Vos elegís cada paso del camino.",
    url: siteUrl,
    siteName: "El Camino",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "El Camino — Simulador de carrera de futbolista",
    description: "Creá tu futbolista y viví su carrera entera, decisión por decisión.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR" className={`${anton.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="stadium-bg min-h-screen">{children}</body>
    </html>
  );
}
