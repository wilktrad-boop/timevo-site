/**
 * Événements d'usage du générateur de livret, envoyés à la mesure d'audience (Rybbit,
 * script chargé dans app/[locale]/layout.tsx). Ils disent où un visiteur s'arrête dans
 * le parcours : sans eux, on ne voit que les pages vues.
 *
 * Aucune donnée personnelle : ni email, ni nom de conciergerie, ni contenu du livret.
 *
 * Les clics sur le lien de rendez-vous passent par les attributs `data-rybbit-event`
 * (ATTRIBUTS_CLIC_DIAGNOSTIC), que le script lit seul ; les autres par suivre().
 */

export const EVENEMENTS_LIVRET = {
  /** Le formulaire d'entrée est accepté : un code part à l'adresse indiquée. */
  codeDemande: "livret_code_demande",
  /** L'outil s'ouvre (code validé). Pas émis quand l'accès est retrouvé dans le navigateur. */
  outilOuvert: "livret_outil_ouvert",
  /** Le PDF est généré et téléchargé. */
  pdfTelecharge: "livret_pdf_telecharge",
  /** Clic sur « Demander un diagnostic gratuit » ; `emplacement` dit lequel des deux boutons. */
  clicDiagnostic: "livret_clic_diagnostic",
} as const;

export type EvenementLivret = (typeof EVENEMENTS_LIVRET)[keyof typeof EVENEMENTS_LIVRET];

type Mesure = { event?: (nom: string, props?: Record<string, string>) => void };

/** Envoie un événement. Sans script de mesure (bloqueur, erreur de chargement, serveur) : rien. */
export function suivre(nom: EvenementLivret, props: Record<string, string> = {}): void {
  try {
    (globalThis as { rybbit?: Mesure }).rybbit?.event?.(nom, props);
  } catch { /* la mesure ne doit jamais gêner l'outil */ }
}

/** Attributs à poser sur le lien de rendez-vous, ou sur un élément qui l'entoure. */
export function attributsClicDiagnostic(emplacement: "bande" | "encart") {
  return { "data-rybbit-event": EVENEMENTS_LIVRET.clicDiagnostic, "data-rybbit-prop-emplacement": emplacement } as const;
}
