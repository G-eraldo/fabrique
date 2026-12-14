import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-line">
          <Link className="footer-title" href="/contact">
            Écrivez-moi <ArrowUpRight aria-hidden="true" />
          </Link>
          <div className="footer-direct">
            <a href="mailto:contact@lafabriqueducode.fr">
              contact@lafabriqueducode.fr
            </a>
            <a href="tel:+33767265366">07 67 26 53 66</a>
          </div>
        </div>
        <nav className="footer-links" aria-label="Liens complémentaires">
          <Link href="/creation-site-web">Sites web</Link>
          <Link href="/creation-site-web/amiens">
            Création de site à Amiens
          </Link>
          <Link href="/automatisations">Automatisation</Link>
          <Link href="/agents-ia">Assistants IA</Link>
          <Link href="/diagnostic-ia">Diagnostic gratuit</Link>
          <Link href="/solutions-metiers">Par métier</Link>
        </nav>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} La Fabrique du Code</span>
          <Link href="/mentions-legales">Mentions légales</Link>
          <Link href="/confidentialite">Confidentialité</Link>
        </div>
      </div>
    </footer>
  );
}
