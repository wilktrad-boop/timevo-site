/**
 * Mail qui accompagne le PDF du rapport : texte et HTML, avec le lien de rendez-vous du site.
 * Texte pur, testé dans tests/avis/courriel.test.ts. Le gabarit et le lien de rendez-vous
 * sont ceux de lib/courriel.ts, partagés avec le mail du livret d'accueil.
 */
import { REPONSES_MAX } from "./calculs.ts";
import { RENDEZ_VOUS, P, LIEN, corpsHtml, urlAffichee } from "../courriel.ts";

/** Libellé du lien de rendez-vous (mail et PDF) et URL affichée : définis une fois pour tout le site. */
export { LIBELLE_DIAGNOSTIC } from "../contact.ts";
export { urlAffichee };

export function courrielRapport(outilUrl: string): { subject: string; text: string; html: string } {
  const intro = `Voici l'analyse de vos avis Google, en pièce jointe, avec une réponse déjà rédigée pour vos derniers avis restés sans réponse (${REPONSES_MAX} au maximum).`;
  const suite = "Pour voir par quoi commencer, on en parle 30 minutes, sans engagement.";
  return {
    subject: "L'analyse de vos avis Google",
    text: [
      "Bonjour,",
      "",
      intro,
      "",
      suite,
      RENDEZ_VOUS.text,
      "",
      `Vous pouvez relancer une analyse sur ${outilUrl}.`,
      "",
      "L'équipe Timevo",
    ].join("\n"),
    html: corpsHtml([
      `<p ${P}>Bonjour,</p>`,
      `<p ${P}>${intro}</p>`,
      `<p ${P}>${suite}</p>`,
      ...RENDEZ_VOUS.html,
      `<p ${P}>Vous pouvez relancer une analyse sur <a href="${outilUrl}" ${LIEN}>${urlAffichee(outilUrl)}</a>.</p>`,
    ]),
  };
}
