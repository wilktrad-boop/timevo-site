/**
 * L'entité « Timevo » telle que la décrivent les données structurées du site.
 *
 * Avant, chaque page redéclarait un ProfessionalService { name, url } isolé :
 * pour Google et les moteurs de réponse (ChatGPT, AI Overviews), c'étaient neuf
 * entités sans lien entre elles, sans fondateurs ni profils externes. Le nom
 * « Timevo » est partagé avec plusieurs homonymes (Timevo Oy en Finlande, un
 * thème Shopify, des montres…) : seul un identifiant stable relié à des profils
 * vérifiables permet de dire « c'est cette agence-là ».
 *
 * Règle : chaque page qui cite Timevo pointe vers ORG_ID ; seule l'accueil
 * porte la description complète (ORG_JSONLD).
 *
 * N'ajouter dans SAME_AS, FOUNDERS[].sameAs et TELEPHONE que des valeurs
 * vérifiées : une URL fausse rattache l'entité à quelqu'un d'autre.
 */

export const BASE = "https://www.timevo.io";

/** Identifiant de l'entité, repris par toutes les pages via { "@id": ORG_ID }. */
export const ORG_ID = `${BASE}/#organization`;

export const ORG_EMAIL = "hello@timevo.io";

/** Format international, ex. "+33 6 12 34 56 78". Vide = non déclaré. */
export const TELEPHONE = "";

/**
 * Profils officiels de Timevo (page LinkedIn entreprise, Instagram, YouTube,
 * fiche Google Business Profile, fiche Wikidata, annuaire-entreprises…).
 * Affichés aussi en pied de page.
 */
export const SAME_AS: { label: string; url: string }[] = [
  { label: "LinkedIn", url: "https://www.linkedin.com/company/timevo-agency/" },
];

type Founder = { name: string; jobTitle: string; sameAs: string[] };

export const FOUNDERS: Founder[] = [
  {
    name: "Willy Paul",
    jobTitle: "Cofondateur, technique et automatisation",
    sameAs: [
      "https://www.linkedin.com/in/willy-paul-timevo/",
      "https://www.instagram.com/willy_timevo/",
    ],
  },
  {
    name: "Maxime Doublet",
    jobTitle: "Cofondateur, stratégie et commercial",
    sameAs: ["https://www.linkedin.com/in/maxime-doublet-timevo/"],
  },
];

/** Référence courte vers l'entité, pour `provider`, `publisher`, `parentOrganization`. */
export const ORG_REF = { "@type": "ProfessionalService", "@id": ORG_ID, name: "Timevo", url: BASE } as const;

/** Description complète, déclarée une seule fois, sur la page d'accueil. */
export const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: "Timevo",
  url: BASE,
  logo: `${BASE}/icon.svg`,
  image: `${BASE}/og-image.png`,
  email: ORG_EMAIL,
  ...(TELEPHONE ? { telephone: TELEPHONE } : {}),
  foundingDate: "2026",
  founder: FOUNDERS.map(f => ({
    "@type": "Person",
    name: f.name,
    jobTitle: f.jobTitle,
    worksFor: { "@id": ORG_ID },
    ...(f.sameAs.length ? { sameAs: f.sameAs } : {}),
  })),
  ...(SAME_AS.length ? { sameAs: SAME_AS.map(s => s.url) } : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Thonon-les-Bains",
    addressRegion: "Haute-Savoie",
    postalCode: "74200",
    addressCountry: "FR",
  },
  areaServed: [
    { "@type": "City", name: "Thonon-les-Bains" },
    { "@type": "City", name: "Évian-les-Bains" },
    { "@type": "City", name: "Annemasse" },
    { "@type": "City", name: "Genève" },
    { "@type": "City", name: "Montpellier" },
    { "@type": "Country", name: "France" },
  ],
  description:
    "Agence IA à Thonon-les-Bains. Automatisations sur mesure, agents IA et contenu pour les PME, construits puis maintenus dans la durée.",
  knowsAbout: ["n8n", "Agents IA", "Automatisation de processus", "Facturation électronique", "SEO local"],
  serviceType: [
    "Automatisation de processus",
    "Agents IA",
    "Création de sites web",
    "SEO",
  ],
};
