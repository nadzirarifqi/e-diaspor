import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Desa Siap Ekspor — Ekosistem Terintegrasi e-desipor",
  description:
    "Program Percontohan Desa Siap Ekspor melalui pengembangan ekosistem terintegrasi e-desipor oleh Konsorsium Kerja Sama Strategis ID SEED dan PT Ina Connext Indonesia (Januari – Desember 2027).",
  keywords: [
    "Desa Siap Ekspor",
    "e-desipor",
    "ID SEED",
    "PT Ina Connext Indonesia",
    "BUM Desa",
    "12 Aksi Prioritas Bangun Desa Bangun Indonesia",
    "Ekspor Desa",
    "Hilirisasi Produk Desa",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${fraunces.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-canvas text-ink font-sans selection:bg-emerald-900 selection:text-cream overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
