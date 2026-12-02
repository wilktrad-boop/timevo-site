/**
 * Pièces communes aux mails des ressources (livret d'accueil, analyse d'avis) : même
 * gabarit et même lien de rendez-vous, pour que les deux mails restent identiques sur
 * ce point. Texte pur, sans dépendance : testé dans tests/avis et tests/livret.
 */
import { CONTACT_HREF, LIBELLE_DIAGNOSTIC } from "./contact.ts";

/** URL telle qu'on l'affiche : sans protocole ni « www. », lisible une fois imprimée. */
export const urlAffichee = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

/** Attributs de style d'un paragraphe et d'un lien dans le corps du mail. */
export const P = 'style="margin:0 0 16px"';
export const LIEN = 'style="color:#1f5bc7"';

/** Le lien de rendez-vous : une ligne en texte, un bouton suivi de l'adresse lisible en HTML. */
export const RENDEZ_VOUS = {
  text: `${LIBELLE_DIAGNOSTIC} : ${CONTACT_HREF}`,
  html: [
    `<p style="margin:0 0 8px"><a href="${CONTACT_HREF}" style="display:inline-block;padding:12px 20px;border-radius:999px;background:#1f5bc7;color:#ffffff;font-weight:bold;text-decoration:none">${LIBELLE_DIAGNOSTIC}</a></p>`,
    `<p style="margin:0 0 16px;font-size:13px;color:#5f5873">Ou par ce lien : <a href="${CONTACT_HREF}" ${LIEN}>${urlAffichee(CONTACT_HREF)}</a></p>`,
  ],
} as const;

/** Corps HTML : les paragraphes donnés, puis la signature. */
export function corpsHtml(paragraphes: readonly string[]): string {
  return [
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#1b1625;max-width:560px">',
    ...paragraphes,
    "<p style=\"margin:0\">L'équipe Timevo</p>",
    "</div>",
  ].join("\n");
}
