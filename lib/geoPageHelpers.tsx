import type { Metadata } from "next";
import NavDkdp from "@/components/NavDkdp";
import FooterDkdp from "@/components/FooterDkdp";
import GeoPage from "@/components/GeoPage";
import StickyMobileCta from "@/components/StickyMobileCta";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedLinks from "@/components/RelatedLinks";
import { CITIES } from "@/lib/cities";
import type { Locale } from "@/lib/pageLabels";
import { CLASSEMENT_MONTPELLIER_PATH } from "@/lib/classements";
import {
  serviceLinks,
  sectorLinks,
  cityLinks,
  cityLink,
  realisationsLink,
  LINK_LABELS,
} from "@/lib/links";

const BASE = "https://www.timevo.io";

export function geoMetadata(citySlug: string, locale: Locale): Metadata {
  const city = CITIES[citySlug];
  if (!city) return {};
  const c = city.content[locale];
  const urlFr = `${BASE}/fr/agence-automatisation-${citySlug}`;
  const urlEn = `${BASE}/en/agence-automatisation-${citySlug}`;
  const url = locale === "fr" ? urlFr : urlEn;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: {
      canonical: url,
      languages: { fr: urlFr, en: urlEn, "x-default": urlFr },
    },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDescription,
      url,
      siteName: "Timevo",
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      alternateLocale: locale === "fr" ? "en_GB" : "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: c.metaTitle,
      description: c.metaDescription,
    },
  };
}

export function GeoPageContent({ citySlug, locale }: { citySlug: string; locale: Locale }) {
  const city = CITIES[citySlug];
  if (!city) return null;
  const c = city.content[locale];

  const url = `${BASE}/${locale}/agence-automatisation-${citySlug}`;

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `Timevo — ${c.city}`,
    url,
    image: `${BASE}/og-image.png`,
    description: c.metaDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: c.city,
      postalCode: city.geo.postalCode,
      addressRegion: c.region,
      addressCountry: city.geo.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: city.geo.latitude,
      longitude: city.geo.longitude,
    },
    areaServed: city.geo.areaServed.map(a => ({ "@type": "City", name: a })),
    priceRange: "€€",
    serviceType:
      locale === "fr"
        ? ["Automatisation de processus", "Agents IA", "Création de sites web", "SEO"]
        : ["Process automation", "AI agents", "Website creation", "SEO"],
  };

  const L = LINK_LABELS[locale];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: L.home, item: `${BASE}/${locale}` },
      { "@type": "ListItem", position: 2, name: c.city, item: url },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <NavDkdp />
      <main>
        <Breadcrumb
          label={locale === "fr" ? "Fil d'Ariane" : "Breadcrumb"}
          items={[
            { href: `/${locale}`, label: L.home },
            { label: cityLink(citySlug, locale).label },
          ]}
        />
        <GeoPage c={c} locale={locale} />
        <RelatedLinks
          eyebrow={L.eyebrow}
          h2={L.h2}
          groups={[
            { title: L.sectors, items: sectorLinks(locale) },
            // Les 4 services principaux sont déjà en cartes plus haut : ici on
            // complète avec formation et réseaux sociaux, absents de ce bloc.
            {
              title: L.otherServices,
              items: [
                ...serviceLinks(locale).filter(s =>
                  s.href.endsWith("/formation") || s.href.endsWith("/reseaux-sociaux")
                ),
                realisationsLink(locale),
              ],
            },
            {
              title: L.cities,
              items: [
                ...cityLinks(locale, citySlug),
                // Comparatif publié en français uniquement.
                ...(citySlug === "montpellier" && locale === "fr"
                  ? [{
                      href: CLASSEMENT_MONTPELLIER_PATH,
                      label: "Comparatif des agences IA à Montpellier",
                      desc: "Neuf agences comparées sur les mêmes critères, Timevo comprise.",
                    }]
                  : []),
              ],
            },
          ]}
        />
      </main>
      <FooterDkdp />
      <StickyMobileCta />
    </>
  );
}
