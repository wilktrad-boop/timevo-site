import test from "node:test";
import assert from "node:assert/strict";
import { courrielCommissions } from "../../lib/commissions/courriel.ts";
import { grille, type Saisie } from "../../lib/commissions/calcul.ts";
import { CONTACT_HREF, LIBELLE_DIAGNOSTIC } from "../../lib/contact.ts";
import { COMMISSIONS, COMMISSIONS_PATH } from "../../lib/ressources.ts";

const OUTIL = `https://www.timevo.io${COMMISSIONS_PATH}`;
const BASE: Saisie = {
  revenus: 100_000, partAirbnb: 60, partBooking: 30,
  tauxAirbnb: 15.5, tauxBooking: 15, tauxPaiement: 1.5,
  tvaNonRecuperee: false, directVise: 30,
};
/** Les espaces insécables de la mise en forme française, ramenées à des espaces simples. */
const plat = (s: string) => s.replace(/[  ]/g, " ");

test("le mail du calcul porte le lien de rendez-vous, en texte et en HTML", () => {
  const m = courrielCommissions(BASE, OUTIL);
  assert.ok(m.text.includes(`${LIBELLE_DIAGNOSTIC} : ${CONTACT_HREF}`));
  assert.match(m.html, new RegExp(`<a href="${CONTACT_HREF}"[^>]*>${LIBELLE_DIAGNOSTIC}</a>`));
  assert.ok(m.text.includes(OUTIL) && m.html.includes(`href="${OUTIL}"`));
});

test("le mail reprend les chiffres saisis et le calcul, canal par canal", () => {
  const m = courrielCommissions(BASE, OUTIL);
  const texte = plat(m.text), html = plat(m.html);
  assert.equal(m.subject, "Vos commissions Airbnb et Booking : le détail");
  for (const morceau of [
    "Revenus de location sur un an : 100 000 €",
    "Airbnb : 60 % des revenus, commission de 15,5 %",
    "Booking : 30 % des revenus, commission de 15 %",
    "En direct : 10 % des revenus, frais de paiement de 1,5 %",
    "TVA sur les commissions : non comptée",
    "Commission Airbnb : 9 300 €",
    "Commission Booking : 4 500 €",
    "Frais de paiement en direct : 150 €",
    "Total sur un an : 13 950 €, soit 14 % de vos revenus (1 163 € par mois)",
  ]) assert.ok(texte.includes(morceau), morceau);
  for (const montant of ["100 000 €", "9 300 €", "4 500 €", "13 950 €"]) assert.ok(html.includes(montant), montant);
});

test("le mail donne un palier de direct par ligne de la grille, à revenus égaux", () => {
  const m = courrielCommissions(BASE, OUTIL);
  const lignes = plat(m.text).split("\n").filter(l => /des revenus en direct :/.test(l));
  assert.equal(lignes.length, grille(BASE).length);
  assert.match(lignes[0], /^- 20 % des revenus en direct : 12 567 € de commissions et frais, soit 1 383 € de moins par an$/);
  assert.match(m.text, /à revenus égaux/);
});

test("le mail dit que c'est un calcul, pas une prévision, et n'emploie pas le vocabulaire du gain", () => {
  const m = courrielCommissions(BASE, OUTIL);
  assert.match(m.text, /pas une prévision/);
  assert.match(m.html, /pas une prévision/);
  assert.doesNotMatch(m.text + m.html, /audit/i);
  assert.doesNotMatch(m.text + m.html, /économi|gagn|garanti/i);
});

test("TVA non récupérée : le mail le dit et les commissions des plateformes sont majorées de 20 %", () => {
  const m = courrielCommissions({ ...BASE, tvaNonRecuperee: true }, OUTIL);
  const texte = plat(m.text);
  assert.ok(texte.includes("TVA sur les commissions : non récupérée, ajoutée au calcul (20 %)"));
  assert.ok(texte.includes("Commission Airbnb : 11 160 €"));
  assert.ok(texte.includes("Commission Booking : 5 400 €"));
});

test("tout en direct : pas de palier, le reste du mail tient", () => {
  const m = courrielCommissions({ ...BASE, partAirbnb: 0, partBooking: 0 }, OUTIL);
  assert.doesNotMatch(m.text, /des revenus en direct :/);
  assert.doesNotMatch(m.text, /à revenus égaux/);
  assert.ok(plat(m.text).includes("Total sur un an : 1 500 €"));
});

test("la page : titre et description dans les limites, sans prix ni promesse de gain", () => {
  assert.ok(COMMISSIONS.metaTitle.length <= 51, `titre : ${COMMISSIONS.metaTitle.length}`);
  assert.ok(COMMISSIONS.metaDescription.length <= 155, `description : ${COMMISSIONS.metaDescription.length}`);
  const copie = JSON.stringify(COMMISSIONS);
  assert.doesNotMatch(copie, /audit/i);
  assert.doesNotMatch(copie, /garanti|vous économis|vous gagn/i);
});
