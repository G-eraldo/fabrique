import { permanentRedirect } from "next/navigation";

// Fusionnée avec l'accueil, qui vise déjà « création de site web dans la Somme ».
export default function SommeRedirect() {
  permanentRedirect("/");
}
