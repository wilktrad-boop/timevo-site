/**
 * Calculateur de commissions Airbnb / Booking (page /fr/ressources/commission-airbnb-booking).
 *
 * Tout part des chiffres saisis par le visiteur : aucune moyenne de marché, aucun gain
 * promis. Les taux proposés par défaut sont des repères modifiables (voir DEFAUTS), et le
 * scénario « plus de réservations en direct » est une simple règle de trois à revenus égaux.
 * Texte pur, sans dépendance : testé dans tests/commissions/calcul.test.ts, et utilisé
 * tel quel par le navigateur (affichage) et par le serveur (mail).
 */

export type Saisie = {
  /** Revenus de location sur un an, tous canaux : ce que paient les voyageurs, ménage compris, hors taxe de séjour. */
  revenus: number;
  /** Part des revenus venant d'Airbnb et de Booking, en %. Le reste est en direct. */
  partAirbnb: number;
  partBooking: number;
  /** Taux prélevés, en %. */
  tauxAirbnb: number;
  tauxBooking: number;
  /** Frais du prestataire de paiement sur les réservations directes, en %. */
  tauxPaiement: number;
  /** Le loueur ne récupère pas la TVA : elle s'ajoute aux commissions des plateformes. */
  tvaNonRecuperee: boolean;
  /** Part des revenus en direct visée par le scénario, en %. */
  directVise: number;
};

/**
 * Repères proposés à l'ouverture, tous modifiables par le visiteur.
 *  - Airbnb : 15,5 %, les frais de service uniques à la charge de l'hôte (aide Airbnb, article 1857).
 *  - Booking : 15 %, l'ordre de grandeur courant en France ; Booking ne publie pas de taux unique,
 *    seul le contrat fait foi.
 *  - Paiement en direct : 1,5 %, l'ordre de grandeur d'un paiement par carte européenne en ligne.
 *  - TVA : 20 %, le taux normal en France.
 */
export const DEFAUTS = { tauxAirbnb: 15.5, tauxBooking: 15, tauxPaiement: 1.5, tva: 20 } as const;

export const BORNES = { revenusMax: 100_000_000, tauxMax: 40 } as const;

export type Canal = { revenus: number; cout: number };
export type Resultat = {
  airbnb: Canal;
  booking: Canal;
  direct: Canal;
  /** Part des revenus en direct, en %. */
  partDirecte: number;
  /** Commissions et frais de paiement sur un an. */
  total: number;
  parMois: number;
  /** Ce que le total représente dans les revenus, en %. */
  partDesRevenus: number;
  /** Revenus moins commissions et frais de paiement. */
  net: number;
};

export function calculer(s: Saisie): Resultat {
  const tva = s.tvaNonRecuperee ? 1 + DEFAUTS.tva / 100 : 1;
  const partDirecte = Math.max(0, 100 - s.partAirbnb - s.partBooking);
  const canal = (part: number, taux: number, coef = 1): Canal => {
    const revenus = (s.revenus * part) / 100;
    return { revenus, cout: (revenus * taux * coef) / 100 };
  };
  const airbnb = canal(s.partAirbnb, s.tauxAirbnb, tva);
  const booking = canal(s.partBooking, s.tauxBooking, tva);
  const direct = canal(partDirecte, s.tauxPaiement);
  const total = airbnb.cout + booking.cout + direct.cout;
  return {
    airbnb, booking, direct, partDirecte, total,
    parMois: total / 12,
    partDesRevenus: s.revenus > 0 ? (total / s.revenus) * 100 : 0,
    net: s.revenus - total,
  };
}

export type Scenario = { directVise: number; resultat: Resultat; ecart: number };

/**
 * Même revenus, mais `directVise` % en direct : les réservations quittent Airbnb et Booking
 * au prorata de leur poids actuel. `ecart` = ce que coûtent les canaux aujourd'hui moins ce
 * qu'ils coûteraient alors (positif = moins de commissions).
 */
export function scenario(s: Saisie, directVise: number): Scenario {
  const actuel = calculer(s);
  const plateformes = s.partAirbnb + s.partBooking;
  const vise = Math.min(100, Math.max(actuel.partDirecte, directVise));
  if (plateformes <= 0) return { directVise: vise, resultat: actuel, ecart: 0 };
  const facteur = (100 - vise) / plateformes;
  const resultat = calculer({ ...s, partAirbnb: s.partAirbnb * facteur, partBooking: s.partBooking * facteur });
  return { directVise: vise, resultat, ecart: actuel.total - resultat.total };
}

/** Paliers du mail : +10, +20, +30 et +40 points de direct, plafonnés à 100 %. */
export function grille(s: Saisie): Scenario[] {
  const actuel = calculer(s).partDirecte;
  if (actuel >= 100) return [];
  const paliers = [10, 20, 30, 40].map(p => Math.min(100, Math.round(actuel + p)));
  return [...new Set(paliers)].map(p => scenario(s, p));
}

export type ChampSaisie = "revenus" | "parts" | "taux" | "directVise";

/** Un nombre saisi à la française : espaces de milliers, virgule décimale. null si ce n'en est pas un. */
export function nombre(valeur: unknown): number | null {
  if (typeof valeur === "number") return Number.isFinite(valeur) ? valeur : null;
  if (typeof valeur !== "string") return null;
  const propre = valeur.replace(/[\s  €%]/g, "").replace(",", ".");
  if (!/^-?\d+(\.\d+)?$/.test(propre)) return null;
  return Number(propre);
}

/** Lit et valide une saisie brute (formulaire ou état du navigateur). Rend le premier champ fautif. */
export function lireSaisie(brut: Record<string, unknown>): Saisie | { erreur: ChampSaisie } {
  const revenus = nombre(brut.revenus);
  if (revenus === null || revenus <= 0 || revenus > BORNES.revenusMax) return { erreur: "revenus" };

  const partAirbnb = nombre(brut.partAirbnb), partBooking = nombre(brut.partBooking);
  if (partAirbnb === null || partBooking === null || partAirbnb < 0 || partBooking < 0 || partAirbnb + partBooking > 100) {
    return { erreur: "parts" };
  }

  const tauxAirbnb = nombre(brut.tauxAirbnb), tauxBooking = nombre(brut.tauxBooking), tauxPaiement = nombre(brut.tauxPaiement);
  const tauxValide = (t: number | null): t is number => t !== null && t >= 0 && t <= BORNES.tauxMax;
  if (!tauxValide(tauxAirbnb) || !tauxValide(tauxBooking) || !tauxValide(tauxPaiement)) return { erreur: "taux" };

  const vise = nombre(brut.directVise);
  if (vise === null || vise < 0 || vise > 100) return { erreur: "directVise" };

  const tvaNonRecuperee = brut.tvaNonRecuperee === true || brut.tvaNonRecuperee === "on";
  return {
    revenus, partAirbnb, partBooking, tauxAirbnb, tauxBooking, tauxPaiement, tvaNonRecuperee,
    directVise: Math.max(vise, 100 - partAirbnb - partBooking),
  };
}

const EUROS = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const TAUX = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });
const PART = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

/** Montant en euros entiers : « 13 950 € ». */
export const euros = (n: number) => EUROS.format(Math.round(n));
/** Taux : une décimale s'il est saisi ainsi (15,5 %), sinon entier (30 %). Les parts calculées sont arrondies. */
export const pourcent = (n: number) => `${(Math.abs(n * 10 - Math.round(n * 10)) < 1e-9 ? TAUX : PART).format(n)} %`;
