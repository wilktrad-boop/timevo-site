import test from "node:test";
import assert from "node:assert/strict";
import { DEFAUTS, calculer, scenario, grille, lireSaisie, euros, pourcent, type Saisie } from "../../lib/commissions/calcul.ts";

const BASE: Saisie = {
  revenus: 100_000, partAirbnb: 60, partBooking: 30,
  tauxAirbnb: 15.5, tauxBooking: 15, tauxPaiement: 1.5,
  tvaNonRecuperee: false, directVise: 30,
};
const proche = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.005, `${a} ≠ ${b}`);

test("les commissions se calculent canal par canal, sur les seuls chiffres saisis", () => {
  const r = calculer(BASE);
  proche(r.partDirecte, 10);
  proche(r.airbnb.revenus, 60_000);
  proche(r.airbnb.cout, 9_300);
  proche(r.booking.revenus, 30_000);
  proche(r.booking.cout, 4_500);
  proche(r.direct.revenus, 10_000);
  proche(r.direct.cout, 150);
  proche(r.total, 13_950);
  proche(r.partDesRevenus, 13.95);
  proche(r.parMois, 1_162.5);
  proche(r.net, 86_050);
});

test("la TVA non récupérée majore les commissions des plateformes, pas les frais de paiement", () => {
  const r = calculer({ ...BASE, tvaNonRecuperee: true });
  proche(r.airbnb.cout, 9_300 * 1.2);
  proche(r.booking.cout, 4_500 * 1.2);
  proche(r.direct.cout, 150);
});

test("le scénario déplace les réservations vers le direct au prorata des plateformes, à revenus égaux", () => {
  const s = scenario(BASE, 30);
  // 10 % → 30 % de direct : les plateformes passent de 90 à 70 points, au prorata (60/30 → 46,67/23,33).
  proche(s.resultat.partDirecte, 30);
  proche(s.resultat.airbnb.revenus + s.resultat.booking.revenus + s.resultat.direct.revenus, 100_000);
  proche(s.resultat.airbnb.revenus / s.resultat.booking.revenus, 2);
  proche(s.resultat.total, (60_000 * 70 / 90) * 0.155 + (30_000 * 70 / 90) * 0.15 + 30_000 * 0.015);
  proche(s.ecart, 13_950 - s.resultat.total);
  assert.ok(s.ecart > 0);
});

test("un scénario égal à la situation actuelle ne change rien, et ne descend jamais sous le direct actuel", () => {
  proche(scenario(BASE, 10).ecart, 0);
  proche(scenario(BASE, 0).ecart, 0);
  proche(scenario(BASE, 0).resultat.partDirecte, 10);
});

test("tout en direct : aucun scénario possible, aucun écart", () => {
  const tout = { ...BASE, partAirbnb: 0, partBooking: 0 };
  proche(calculer(tout).total, 1_500);
  proche(scenario(tout, 100).ecart, 0);
  assert.deepEqual(grille(tout), []);
});

test("la grille du mail propose des paliers au-dessus du direct actuel, sans dépasser 100 %", () => {
  assert.deepEqual(grille(BASE).map(l => l.directVise), [20, 30, 40, 50]);
  assert.deepEqual(grille({ ...BASE, partAirbnb: 10, partBooking: 5 }).map(l => l.directVise), [95, 100]);
  for (const l of grille(BASE)) assert.ok(l.ecart > 0);
});

test("les taux par défaut sont ceux annoncés sur la page", () => {
  assert.deepEqual(DEFAUTS, { tauxAirbnb: 15.5, tauxBooking: 15, tauxPaiement: 1.5, tva: 20 });
});

test("la saisie accepte la virgule et les espaces, et refuse ce qui n'a pas de sens", () => {
  const brut = {
    revenus: "100 000", partAirbnb: "60", partBooking: "30", tauxAirbnb: "15,5", tauxBooking: "15",
    tauxPaiement: "1,5", tvaNonRecuperee: "on", directVise: "30",
  };
  const ok = lireSaisie(brut);
  assert.ok(!("erreur" in ok));
  assert.deepEqual(ok, { ...BASE, tvaNonRecuperee: true });

  assert.deepEqual(lireSaisie({ ...brut, revenus: "" }), { erreur: "revenus" });
  assert.deepEqual(lireSaisie({ ...brut, revenus: "0" }), { erreur: "revenus" });
  assert.deepEqual(lireSaisie({ ...brut, revenus: "abc" }), { erreur: "revenus" });
  assert.deepEqual(lireSaisie({ ...brut, revenus: "1e12" }), { erreur: "revenus" });
  assert.deepEqual(lireSaisie({ ...brut, partAirbnb: "80", partBooking: "30" }), { erreur: "parts" });
  assert.deepEqual(lireSaisie({ ...brut, partAirbnb: "-5" }), { erreur: "parts" });
  assert.deepEqual(lireSaisie({ ...brut, tauxBooking: "60" }), { erreur: "taux" });
  assert.deepEqual(lireSaisie({ ...brut, tauxPaiement: "-1" }), { erreur: "taux" });
  assert.deepEqual(lireSaisie({ ...brut, directVise: "150" }), { erreur: "directVise" });
});

test("une part directe visée sous le direct actuel est ramenée au direct actuel", () => {
  const s = lireSaisie({
    revenus: "50000", partAirbnb: "50", partBooking: "20", tauxAirbnb: "15,5", tauxBooking: "15",
    tauxPaiement: "1,5", directVise: "10",
  });
  assert.ok(!("erreur" in s));
  if (!("erreur" in s)) { proche(s.directVise, 30); assert.equal(s.tvaNonRecuperee, false); }
});

test("les montants s'affichent en euros entiers et les taux avec une décimale au plus", () => {
  assert.equal(euros(13_950.4).replace(/\s/g, " "), "13 950 €");
  assert.equal(euros(0).replace(/\s/g, " "), "0 €");
  assert.equal(pourcent(15.5).replace(/\s/g, " "), "15,5 %");
  assert.equal(pourcent(13.95).replace(/\s/g, " "), "14 %");
  assert.equal(pourcent(30).replace(/\s/g, " "), "30 %");
});
