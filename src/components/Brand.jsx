import Image from "next/image";
import Link from "next/link";

export default function Brand({ onClick }) {
  return (
    <Link
      href="/"
      className="brand"
      aria-label="La Fabrique du Code, accueil"
      onClick={onClick}
    >
      <Image
        src="/logo.webp"
        width={512}
        height={512}
        alt="La Fabrique du Code"
        unoptimized
        loading="eager"
      />
    </Link>
  );
}
