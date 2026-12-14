import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import localFont from "next/font/local";
import "./globals.css";

const body = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--font-body",
});

const display = localFont({
  src: "../../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-display",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf6ea",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "La Fabrique du Code | Création de sites web dans la Somme",
    template: "%s | La Fabrique du Code",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={body.variable + " " + display.variable}>
      <body>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-100 focus:rounded-lg focus:bg-white focus:p-3"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <JsonLd />
      </body>
    </html>
  );
}
