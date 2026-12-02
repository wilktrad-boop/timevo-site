/**
 * Mail qui accompagne le PDF du rapport : texte et HTML, avec le lien de rendez-vous du site.
 * Texte pur, testé dans tests/avis/courriel.test.ts.
 */
import { CONTACT_HREF } from "../contact.ts";
import { REPONSES_MAX } from "./calculs.ts";

/** Libellé du lien de rendez-vous (mail et PDF), celui du bouton principal du site. */
export const LIBELLE_DIAGNOSTIC = "Demander un diagnostic gratuit";

/** URL telle qu'on l'affiche : sans protocole ni « www. », lisible une fois imprimée. */
export const urlAffichee = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

export function courrielRapport(outilUrl: string): { subject: string; text: string; html: string } {
  const intro = `Voici l'analyse de vos avis Google, en pièce jointe, avec une réponse déjà rédigée pour vos derniers avis restés sans réponse (${REPONSES_MAX} au maximum).`;
  const suite = "Pour voir par quoi commencer, on en parle 30 minutes, sans engagement.";
  const p = 'style="margin:0 0 16px"';
  const lien = 'style="color:#1f5bc7"';
  return {
    subject: "L'analyse de vos avis Google",
    text: [
      "Bonjour,",
      "",
      intro,
      "",
      suite,
      `${LIBELLE_DIAGNOSTIC} : ${CONTACT_HREF}`,
      "",
      `Vous pouvez relancer une analyse sur ${outilUrl}.`,
      "",
      "L'équipe Timevo",
    ].join("\n"),
    html: [
      '<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#1b1625;max-width:560px">',
      `<p ${p}>Bonjour,</p>`,
      `<p ${p}>${intro}</p>`,
      `<p ${p}>${suite}</p>`,
      `<p style="margin:0 0 8px"><a href="${CONTACT_HREF}" style="display:inline-block;padding:12px 20px;border-radius:999px;background:#1f5bc7;color:#ffffff;font-weight:bold;text-decoration:none">${LIBELLE_DIAGNOSTIC}</a></p>`,
      `<p style="margin:0 0 16px;font-size:13px;color:#5f5873">Ou par ce lien : <a href="${CONTACT_HREF}" ${lien}>${urlAffichee(CONTACT_HREF)}</a></p>`,
      `<p ${p}>Vous pouvez relancer une analyse sur <a href="${outilUrl}" ${lien}>${urlAffichee(outilUrl)}</a>.</p>`,
      "<p style=\"margin:0\">L'équipe Timevo</p>",
      "</div>",
    ].join("\n"),
  };
}
