import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import SiteAnalytics from "@/components/SiteAnalytics";
import { Fraunces } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fdfcfa",
};

export const metadata = {
  metadataBase: new URL("https://lafabriqueducode.fr"),
  title: {
    default: "La Fabrique du Code | Sites web, automatisations et IA",
    template: "%s | La Fabrique du Code",
  },
  description:
    "Gérald François crée des sites web sur mesure pour les artisans, commerçants, indépendants et PME de la Somme. Un seul interlocuteur et un devis personnalisé.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "La Fabrique du Code",
    title: "Votre site web, fabriqué sur mesure",
    description:
      "Sites web sur mesure pour les artisans, commerçants, indépendants et PME de la Somme.",
    url: "https://lafabriqueducode.fr",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={display.variable}>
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
        <SiteAnalytics />
      </body>
    </html>
  );
}
