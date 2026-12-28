import { MetadataRoute } from "next";
import { SECTOR_SLUGS } from "@/lib/sectors";
import { CITY_SLUGS } from "@/lib/cities";
import { DEMO_SLUGS } from "@/lib/demoDashboards";
import { AVIS_PATH, COMMISSIONS_PATH, LIVRET_PATH } from "@/lib/ressources";
import { CLASSEMENTS, RELEVE } from "@/lib/classements";
import { RESEARCH_PATH } from "@/lib/links";

const BASE = "https://www.timevo.io";

const SERVICE_SLUGS = ["automatisation", "agents-ia", "formation", "sites-web", "seo", "reseaux-sociaux"] as const;

/**
 * Dates de dernière modification du CONTENU, par groupe de pages.
 *
 * Elles étaient calculées avec `new Date()`, donc réévaluées à chaque build :
 * les 34 URLs portaient la même date et elle changeait à chaque déploiement,
 * y compris pour un changement de CSS. Google finit par ignorer un lastmod
 * aussi bruyant, et le signal ne sert plus à rien.
 *
 * À mettre à jour à la main quand on touche au contenu d'un groupe — pas
 * quand on touche au code.
 */
const UPDATED = {
  home: "2026-12-18",         // rangée de logos clients sous le bandeau de chiffres
  services: "2026-12-17",     // page Création de site web : exemples de réalisations à la place du scénario type
  realisations: "2026-12-17", // ajout de Deus Ex Machina Théâtre
  sectors: "2026-11-21",      // page conciergerie, titres raccourcis, bouton « diagnostic gratuit »
  cities: "2026-11-21",       // « Agence IA », bouton « diagnostic gratuit »
  demos: "2026-11-21",        // bouton « diagnostic gratuit » au lieu d'« audit »
  facturation: "2026-08-28",  // retrait du prix affiché sur la page facturation électronique
  ressources: "2026-12-03",   // ajout du calculateur de commissions Airbnb / Booking
  research: "2026-11-22",     // création de la page sociétés d'études (fr + en)
} as const;

export default function sitemap(): MetadataRoute.Sitemap {

  return [
    // Home pages
    {
      url: `${BASE}/fr`,
      lastModified: UPDATED.home,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          fr: `${BASE}/fr`,
          en: `${BASE}/en`,
          "x-default": `${BASE}/fr`,
        },
      },
    },
    {
      url: `${BASE}/en`,
      lastModified: UPDATED.home,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          fr: `${BASE}/fr`,
          en: `${BASE}/en`,
          "x-default": `${BASE}/fr`,
        },
      },
    },

    // Solutions index
    {
      url: `${BASE}/fr/solutions`,
      lastModified: UPDATED.services,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          fr: `${BASE}/fr/solutions`,
          en: `${BASE}/en/solutions`,
          "x-default": `${BASE}/fr/solutions`,
        },
      },
    },
    {
      url: `${BASE}/en/solutions`,
      lastModified: UPDATED.services,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          fr: `${BASE}/fr/solutions`,
          en: `${BASE}/en/solutions`,
          "x-default": `${BASE}/fr/solutions`,
        },
      },
    },

    // Réalisations
    {
      url: `${BASE}/fr/realisations`,
      lastModified: UPDATED.realisations,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          fr: `${BASE}/fr/realisations`,
          en: `${BASE}/en/realisations`,
          "x-default": `${BASE}/fr/realisations`,
        },
      },
    },
    {
      url: `${BASE}/en/realisations`,
      lastModified: UPDATED.realisations,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          fr: `${BASE}/fr/realisations`,
          en: `${BASE}/en/realisations`,
          "x-default": `${BASE}/fr/realisations`,
        },
      },
    },

    // Ressources (français uniquement, sans alternate hreflang)
    {
      url: `${BASE}${LIVRET_PATH}`,
      lastModified: UPDATED.ressources,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE}${LIVRET_PATH}/creer`,
      lastModified: UPDATED.ressources,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE}${AVIS_PATH}`,
      lastModified: UPDATED.ressources,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE}${COMMISSIONS_PATH}`,
      lastModified: UPDATED.ressources,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...CLASSEMENTS.map(c => ({
      url: `${BASE}${c.path}`,
      lastModified: RELEVE,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

    // Sociétés d'études : chaînes de traduction (FR + EN)
    ...(["fr", "en"] as const).map(locale => ({
      url: `${BASE}/${locale}${RESEARCH_PATH}`,
      lastModified: UPDATED.research,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          fr: `${BASE}/fr${RESEARCH_PATH}`,
          en: `${BASE}/en${RESEARCH_PATH}`,
          "x-default": `${BASE}/fr${RESEARCH_PATH}`,
        },
      },
    })),

    // Facturation électronique
    {
      url: `${BASE}/fr/facturation-electronique`,
      lastModified: UPDATED.facturation,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          fr: `${BASE}/fr/facturation-electronique`,
          en: `${BASE}/en/facturation-electronique`,
          "x-default": `${BASE}/fr/facturation-electronique`,
        },
      },
    },
    {
      url: `${BASE}/en/facturation-electronique`,
      lastModified: UPDATED.facturation,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          fr: `${BASE}/fr/facturation-electronique`,
          en: `${BASE}/en/facturation-electronique`,
          "x-default": `${BASE}/fr/facturation-electronique`,
        },
      },
    },

    // Service pages (5 slugs × 2 locales)
    ...SERVICE_SLUGS.flatMap((slug) => [
      {
        url: `${BASE}/fr/solutions/${slug}`,
        lastModified: UPDATED.services,
        changeFrequency: "monthly" as const,
        priority: 0.85,
        alternates: {
          languages: {
            fr: `${BASE}/fr/solutions/${slug}`,
            en: `${BASE}/en/solutions/${slug}`,
            "x-default": `${BASE}/fr/solutions/${slug}`,
          },
        },
      },
      {
        url: `${BASE}/en/solutions/${slug}`,
        lastModified: UPDATED.services,
        changeFrequency: "monthly" as const,
        priority: 0.75,
        alternates: {
          languages: {
            fr: `${BASE}/fr/solutions/${slug}`,
            en: `${BASE}/en/solutions/${slug}`,
            "x-default": `${BASE}/fr/solutions/${slug}`,
          },
        },
      },
    ]),

    // Sector pages (FR + EN)
    ...SECTOR_SLUGS.flatMap(secteur => [
      {
        url: `${BASE}/fr/automatisation-pour/${secteur}`,
        lastModified: UPDATED.sectors,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: {
          languages: {
            fr: `${BASE}/fr/automatisation-pour/${secteur}`,
            en: `${BASE}/en/automatisation-pour/${secteur}`,
            "x-default": `${BASE}/fr/automatisation-pour/${secteur}`,
          },
        },
      },
      {
        url: `${BASE}/en/automatisation-pour/${secteur}`,
        lastModified: UPDATED.sectors,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: {
          languages: {
            fr: `${BASE}/fr/automatisation-pour/${secteur}`,
            en: `${BASE}/en/automatisation-pour/${secteur}`,
            "x-default": `${BASE}/fr/automatisation-pour/${secteur}`,
          },
        },
      },
    ]),

    // Demo dashboards (FR + EN). Priorité sous celle de la page secteur :
    // c'est la page secteur qui doit ranker, la démo la soutient.
    ...DEMO_SLUGS.flatMap(secteur => [
      {
        url: `${BASE}/fr/demo/${secteur}`,
        lastModified: UPDATED.demos,
        changeFrequency: "monthly" as const,
        priority: 0.6,
        alternates: {
          languages: {
            fr: `${BASE}/fr/demo/${secteur}`,
            en: `${BASE}/en/demo/${secteur}`,
            "x-default": `${BASE}/fr/demo/${secteur}`,
          },
        },
      },
      {
        url: `${BASE}/en/demo/${secteur}`,
        lastModified: UPDATED.demos,
        changeFrequency: "monthly" as const,
        priority: 0.5,
        alternates: {
          languages: {
            fr: `${BASE}/fr/demo/${secteur}`,
            en: `${BASE}/en/demo/${secteur}`,
            "x-default": `${BASE}/fr/demo/${secteur}`,
          },
        },
      },
    ]),

    // Geo / city pages (FR + EN)
    ...CITY_SLUGS.flatMap(city => [
      {
        url: `${BASE}/fr/agence-automatisation-${city}`,
        lastModified: UPDATED.cities,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: {
          languages: {
            fr: `${BASE}/fr/agence-automatisation-${city}`,
            en: `${BASE}/en/agence-automatisation-${city}`,
            "x-default": `${BASE}/fr/agence-automatisation-${city}`,
          },
        },
      },
      {
        url: `${BASE}/en/agence-automatisation-${city}`,
        lastModified: UPDATED.cities,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: {
          languages: {
            fr: `${BASE}/fr/agence-automatisation-${city}`,
            en: `${BASE}/en/agence-automatisation-${city}`,
            "x-default": `${BASE}/fr/agence-automatisation-${city}`,
          },
        },
      },
    ]),
  ];
}
