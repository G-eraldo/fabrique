import Link from "next/link";

export default function Brand({ onClick }) {
  return (
    <Link
      href="/"
      className="brand"
      aria-label="La Fabrique du Code, accueil"
      onClick={onClick}
    >
      <svg viewBox="60 124 406 228" aria-hidden="true">
        <defs>
          <filter id="brand-ink" colorInterpolationFilters="sRGB">
            {/* Sur le logo d’origine, l’encre et le papier se distinguent
                par leur niveau de vert. Les bords gardent leur transparence. */}
            <feColorMatrix
              type="matrix"
              values="0  0     0  0     0.267
                      0  0     0  0     0.184
                      0  0     0  0     0.133
                      0 -1.43  0  1.31  0"
            />
          </filter>
        </defs>
        <image
          href="/logo.webp"
          width="512"
          height="512"
          filter="url(#brand-ink)"
        />
      </svg>
    </Link>
  );
}
