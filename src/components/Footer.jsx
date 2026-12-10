import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand">
              La Fabrique <span>du Code</span>
            </Link>
            <p>
              Sites web, automatisations et assistants IA pour les
              professionnels. Basé dans la Somme, je travaille aussi à distance
              partout en France.
            </p>
          </div>
          <div className="footer-col">
            <h2>Offres</h2>
            <Link href="/creation-site-web">Sites web</Link>
            <Link href="/creation-site-web/amiens">Site web à Amiens</Link>
            <Link href="/automatisations">Automatisations</Link>
            <Link href="/agents-ia">Assistants IA</Link>
            <Link href="/diagnostic-ia">Diagnostic IA gratuit</Link>
            <Link href="/services">Toutes les offres</Link>
          </div>
          <div className="footer-col">
            <h2>Ressources</h2>
            <Link href="/realisations">Réalisations</Link>
            <Link href="/solutions-metiers">Par métier</Link>
            <Link href="/guides">Guides</Link>
            <Link href="/a-propos">À propos</Link>
          </div>
          <div className="footer-col">
            <h2>Contact</h2>
            <Link href="/contact">Parler de mon projet</Link>
            <a href="mailto:contact@lafabriqueducode.fr">
              contact@lafabriqueducode.fr
            </a>
            <a href="tel:+33767265366">07 67 26 53 66</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} La Fabrique du Code · Gérald François
          </span>
          <span>
            <Link href="/mentions-legales">Mentions légales</Link> ·{" "}
            <Link href="/confidentialite">Confidentialité</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
