import { setRequestLocale } from "next-intl/server";
import NavDkdp from "@/components/NavDkdp";
import HeroDkdp from "@/components/HeroDkdp";
import StatsBand from "@/components/StatsBand";
import BulletSection from "@/components/BulletSection";
import SolutionCards from "@/components/SolutionCards";
import CardSection from "@/components/CardSection";
import MethodDkdp from "@/components/MethodDkdp";
import FaqDkdp from "@/components/FaqDkdp";
import ContactCard from "@/components/ContactCard";
import FooterDkdp from "@/components/FooterDkdp";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import {
  IconAlert, IconTarget, IconTrend, IconGrid, IconSpark,
} from "@/components/SectionIcons";
import StickyMobileCta from "@/components/StickyMobileCta";
import { ORG_JSONLD } from "@/lib/entite";

/**
 * Fiche d'établissement plutôt que service national : l'agence est à
 * Thonon-les-Bains (siège) et à Montpellier, et la FAQ « Vous êtes où ? »
 * le dit. La déclaration doit dire la même chose que la page. Elle vit dans lib/entite.ts,
 * avec l'identifiant que reprennent toutes les autres pages.
 */
const jsonLd = ORG_JSONLD;

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NavDkdp />
      <main>
        <HeroDkdp />
        <StatsBand />
        <ScrollFadeIn><BulletSection ns="pain" id="probleme" icon={<IconAlert />} /></ScrollFadeIn>
        <ScrollFadeIn><SolutionCards /></ScrollFadeIn>
        <ScrollFadeIn><BulletSection ns="pourqui" id="pour-qui" icon={<IconTarget />} /></ScrollFadeIn>
        <ScrollFadeIn><MethodDkdp /></ScrollFadeIn>
        <ScrollFadeIn><BulletSection ns="results" id="resultats" icon={<IconTrend />} /></ScrollFadeIn>
        <ScrollFadeIn><CardSection ns="usecases" id="cas-usage" icon={<IconGrid />} /></ScrollFadeIn>
        <ScrollFadeIn><CardSection ns="why" id="pourquoi-nous" icon={<IconSpark />} /></ScrollFadeIn>
        <ScrollFadeIn><FaqDkdp /></ScrollFadeIn>
        <ScrollFadeIn><ContactCard /></ScrollFadeIn>
      </main>
      <FooterDkdp />
      <StickyMobileCta />
    </>
  );
}
