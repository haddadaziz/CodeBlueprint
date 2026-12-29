import type { Metadata } from "next";
import { Chivo, Chivo_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MotionProvider from "@/components/MotionProvider";
import { SITE_NAME, SITE_URL } from "@/lib/metadata";
import "./globals.css";

const chivo = Chivo({
  variable: "--font-chivo",
  subsets: ["latin"],
});

const chivoMono = Chivo_Mono({
  variable: "--font-chivo-mono",
  subsets: ["latin"],
  preload: false, // utilisée seulement dans les blocs de code
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${chivo.variable} ${chivoMono.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3"
        >
          Aller au contenu
        </a>
        <Header />
        <MotionProvider>
          <main id="contenu" className="flex-1">
            {children}
          </main>
        </MotionProvider>
        <Footer />
      </body>
    </html>
  );
}
