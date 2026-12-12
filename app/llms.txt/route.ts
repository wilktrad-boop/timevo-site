import {
  serviceLinks,
  sectorLinks,
  cityLinks,
  demoLinks,
  realisationsLink,
  researchLink,
  type LinkItem,
} from "@/lib/links";
import { AVIS_PATH, COMMISSIONS_PATH, LIVRET_PATH } from "@/lib/ressources";
import { BASE, FOUNDERS, ORG_EMAIL, SAME_AS } from "@/lib/entite";

/**
 * /llms.txt (https://llmstxt.org) : résumé du site pour les moteurs de réponse.
 *
 * Sans ce fichier, l'URL tombait dans app/[locale] avec locale = "llms.txt" et
 * servait la page d'accueil en HTML (code 200, <html lang="llms.txt">).
 *
 * Tout est tiré de lib/links.ts et lib/entite.ts : quand une page, un secteur
 * ou une ville change là-bas, le fichier suit sans retouche.
 */
export const dynamic = "force-static";

const line = (l: LinkItem) => `- [${l.label}](${BASE}${l.href}): ${l.desc}`;

export function GET() {
  const fr = "fr" as const;
  const body = [
    "# Timevo",
    "",
    "> Agence IA à Thonon-les-Bains (Haute-Savoie) et Montpellier. Timevo conçoit des automatisations sur mesure (workflows n8n), des agents IA et des sites web pour les PME, puis les maintient dans la durée. Premier système en production sous deux à trois semaines après le diagnostic, date d'engagement écrite avant de commencer. Le code et les workflows appartiennent au client.",
    "",
    `Fondateurs : ${FOUNDERS.map(f => f.name).join(" et ")}. Contact : ${ORG_EMAIL}. Zone : bassin lémanique (Thonon, Évian, Annemasse, Annecy, Genève), Hérault, et à distance partout en France.`,
    "",
    "Timevo n'a pas de lien avec Timevo Oy (Finlande, timevo.fi) ni avec le thème Shopify ou les logiciels de suivi du temps du même nom.",
    "",
    "## Solutions",
    ...serviceLinks(fr).map(line),
    "",
    "## Automatisation par métier",
    ...sectorLinks(fr).map(line),
    // Les démos portent toutes le même libellé : on y ajoute le métier, lu dans l'URL.
    ...demoLinks(fr).map(l => line({ ...l, label: `${l.label} : ${l.href.split("/").pop()?.replace(/-/g, " ")}` })),
    "",
    "## Agences locales",
    ...cityLinks(fr).map(line),
    "",
    "## Autres pages",
    line(realisationsLink(fr)),
    `- [Facturation électronique 2026](${BASE}/fr/facturation-electronique): mise en conformité et automatisation des flux de factures pour les PME.`,
    line(researchLink(fr)),
    "",
    "## Ressources gratuites",
    `- [Livret d'accueil Airbnb](${BASE}${LIVRET_PATH})`,
    `- [Répondre aux avis Google](${BASE}${AVIS_PATH})`,
    `- [Calculateur de commissions Airbnb / Booking](${BASE}${COMMISSIONS_PATH})`,
    ...(SAME_AS.length ? ["", "## Profils officiels", ...SAME_AS.map(s => `- [${s.label}](${s.url})`)] : []),
    "",
    "## Optional",
    `- [English version](${BASE}/en)`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
