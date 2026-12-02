/**
 * Point de contact unique du site. La même URL était recopiée dans dix
 * composants ; l'agenda intégré du bloc « Commencer » en ajoutait une
 * onzième, dérivée de la première. Elle vit ici.
 */
export const CONTACT_HREF = "https://calendly.com/hello-timevo/diagnostic-offert";

/**
 * Libellé du lien de rendez-vous hors des pages traduites (mails, PDF, outils des
 * ressources, en français uniquement) : celui du bouton principal du site
 * (`hero.cta_primary` dans messages/fr.json). « Diagnostic », jamais « audit ».
 */
export const LIBELLE_DIAGNOSTIC = "Demander un diagnostic gratuit";

/**
 * URL d'intégration de l'agenda, aux couleurs du site.
 *
 * `embed_domain` n'est pas décoratif : sans lui, Calendly sert une page vide
 * dans l'iframe. Il doit porter le domaine réel de la page hôte, donc il est
 * calculé côté client au moment de l'affichage plutôt que figé ici.
 *
 * Calendly attend des hex sans dièse ; ils sont donc écrits en dur, mais
 * restent alignés sur --bg, --text et --accent de globals.css.
 */
export function contactEmbedSrc(hostname: string): string {
  const params = new URLSearchParams({
    embed_domain: hostname,
    embed_type: "Inline",
    hide_gdpr_banner: "1",
    background_color: "100c18",
    text_color: "efecf5",
    primary_color: "5fa8ff",
  });
  return `${CONTACT_HREF}?${params.toString()}`;
}

/**
 * Contact de la page /research (chaînes de traduction pour les sociétés
 * d'études). Adresse distincte de hello@timevo.io : c'est celle d'où partent
 * les emails de prospection, et la page ne propose aucune autre action — ni
 * agenda, ni formulaire.
 */
export const RESEARCH_EMAIL = "contact@timevo.online";
export const RESEARCH_MAILTO = `mailto:${RESEARCH_EMAIL}`;
