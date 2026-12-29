import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  // Pas d'en-tête HTTP « Link » hreflang : les balises hreflang du <head>
  // (generateMetadata) font foi. L'en-tête de next-intl contredisait ces balises :
  // son x-default pointait vers l'URL sans préfixe, qui redirige, et il annonçait
  // une version anglaise des ressources, qui n'existe pas (404).
  alternateLinks: false,
});
