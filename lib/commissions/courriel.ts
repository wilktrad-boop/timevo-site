/**
 * Mail du calculateur de commissions : le détail du calcul, canal par canal, puis les
 * paliers de réservations en direct, avec le lien de rendez-vous du site. Même gabarit
 * que les mails du livret et de l'analyse d'avis (lib/courriel.ts).
 * Texte pur, testé dans tests/commissions/courriel.test.ts.
 *
 * Tous les montants viennent de la saisie du visiteur, recalculés côté serveur. Le mail
 * le dit, et ne présente jamais l'écart comme un gain attendu.
 */
import { DEFAUTS, calculer, grille, euros, pourcent, type Saisie } from "./calcul.ts";
import { RENDEZ_VOUS, P, LIEN, corpsHtml, urlAffichee } from "../courriel.ts";

const TITRE = 'style="margin:24px 0 8px;font-size:15px;font-weight:bold"';
const TABLE = 'style="border-collapse:collapse;width:100%;margin:0 0 16px;font-size:14px"';
const TD = 'style="padding:8px 0;border-bottom:1px solid #e3deee;vertical-align:top"';
const TD_D = 'style="padding:8px 0 8px 16px;border-bottom:1px solid #e3deee;text-align:right;white-space:nowrap;vertical-align:top"';

type Ligne = readonly [libelle: string, valeur: string];

const tableHtml = (lignes: readonly Ligne[]) =>
  `<table ${TABLE}>${lignes.map(([l, v]) => `<tr><td ${TD}>${l}</td><td ${TD_D}>${v}</td></tr>`).join("")}</table>`;
const listeTexte = (lignes: readonly Ligne[]) => lignes.map(([l, v]) => `- ${l} : ${v}`);

export function courrielCommissions(s: Saisie, outilUrl: string): { subject: string; text: string; html: string } {
  const r = calculer(s);
  const paliers = grille(s);

  const intro = "Voici le détail de votre calcul, à partir des chiffres que vous avez saisis.";
  const chiffres: Ligne[] = [
    ["Revenus de location sur un an", euros(s.revenus)],
    ["Airbnb", `${pourcent(s.partAirbnb)} des revenus, commission de ${pourcent(s.tauxAirbnb)}`],
    ["Booking", `${pourcent(s.partBooking)} des revenus, commission de ${pourcent(s.tauxBooking)}`],
    ["En direct", `${pourcent(r.partDirecte)} des revenus, frais de paiement de ${pourcent(s.tauxPaiement)}`],
    ["TVA sur les commissions", s.tvaNonRecuperee ? `non récupérée, ajoutée au calcul (${pourcent(DEFAUTS.tva)})` : "non comptée"],
  ];
  const couts: Ligne[] = [
    ["Commission Airbnb", euros(r.airbnb.cout)],
    ["Commission Booking", euros(r.booking.cout)],
    ["Frais de paiement en direct", euros(r.direct.cout)],
    ["Total sur un an", `${euros(r.total)}, soit ${pourcent(r.partDesRevenus)} de vos revenus (${euros(r.parMois)} par mois)`],
  ];
  const direct: Ligne[] = paliers.map(p => [
    `${pourcent(p.directVise)} des revenus en direct`,
    `${euros(p.resultat.total)} de commissions et frais, soit ${euros(p.ecart)} de moins par an`,
  ]);

  const titreDirect = "Si davantage de réservations passaient en direct, à revenus égaux";
  const reserve =
    "Ces montants sont un calcul sur vos chiffres, pas une prévision : ils ne disent pas combien de réservations vous obtiendrez en direct. Vérifiez vos taux sur vos relevés Airbnb et dans votre contrat Booking.";
  const suite = "Pour voir ce qui permettrait de reprendre une part de direct sur vos logements, on en parle 30 minutes, sans engagement.";

  return {
    subject: "Vos commissions Airbnb et Booking : le détail",
    text: [
      "Bonjour,",
      "",
      intro,
      "",
      "Vos chiffres",
      ...listeTexte(chiffres),
      "",
      "Ce que cela représente sur un an",
      ...listeTexte(couts),
      "",
      ...(direct.length ? [titreDirect, ...listeTexte(direct), ""] : []),
      reserve,
      "",
      suite,
      RENDEZ_VOUS.text,
      "",
      `Vous pouvez refaire le calcul sur ${outilUrl}.`,
      "",
      "L'équipe Timevo",
    ].join("\n"),
    html: corpsHtml([
      `<p ${P}>Bonjour,</p>`,
      `<p ${P}>${intro}</p>`,
      `<p ${TITRE}>Vos chiffres</p>`,
      tableHtml(chiffres),
      `<p ${TITRE}>Ce que cela représente sur un an</p>`,
      tableHtml(couts),
      ...(direct.length ? [`<p ${TITRE}>${titreDirect}</p>`, tableHtml(direct)] : []),
      `<p ${P}>${reserve}</p>`,
      `<p ${P}>${suite}</p>`,
      ...RENDEZ_VOUS.html,
      `<p ${P}>Vous pouvez refaire le calcul sur <a href="${outilUrl}" ${LIEN}>${urlAffichee(outilUrl)}</a>.</p>`,
    ]),
  };
}
