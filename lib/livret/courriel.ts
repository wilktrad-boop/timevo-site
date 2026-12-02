/**
 * Mail qui accompagne le PDF du livret d'accueil : texte et HTML, avec le lien de
 * rendez-vous du site. Même gabarit que le mail de l'analyse d'avis (lib/courriel.ts).
 * Texte pur, testé dans tests/livret/courriel.test.ts.
 *
 * Le lien de rendez-vous est dans le mail, jamais dans le PDF : le livret est le
 * document de la conciergerie, à sa marque, destiné à ses voyageurs.
 */
import { GENERATEUR } from "../ressources.ts";
import { RENDEZ_VOUS, P, LIEN, corpsHtml, urlAffichee } from "../courriel.ts";

export function courrielLivret(outilUrl: string): { subject: string; text: string; html: string } {
  const intro = "Voici votre livret d'accueil, en pièce jointe.";
  const modifier = (lien: string) => `Pour le modifier, revenez sur ${lien} depuis le même navigateur : votre brouillon y est enregistré.`;
  const suite = `${GENERATEUR.bridge} Pour voir ce que cela donnerait pour vos logements, on en parle 30 minutes, sans engagement.`;
  return {
    subject: "Votre livret d'accueil",
    text: [
      "Bonjour,",
      "",
      intro,
      "",
      modifier(outilUrl),
      "",
      suite,
      RENDEZ_VOUS.text,
      "",
      "L'équipe Timevo",
    ].join("\n"),
    html: corpsHtml([
      `<p ${P}>Bonjour,</p>`,
      `<p ${P}>${intro}</p>`,
      `<p ${P}>${modifier(`<a href="${outilUrl}" ${LIEN}>${urlAffichee(outilUrl)}</a>`)}</p>`,
      `<p ${P}>${suite}</p>`,
      ...RENDEZ_VOUS.html,
    ]),
  };
}
