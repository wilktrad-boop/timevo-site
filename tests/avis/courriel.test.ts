import test from "node:test";
import assert from "node:assert/strict";
import { courrielRapport, LIBELLE_DIAGNOSTIC } from "../../lib/avis/courriel.ts";
import { CONTACT_HREF } from "../../lib/contact.ts";

const OUTIL = "https://www.timevo.io/fr/ressources/repondre-avis-google";

test("le mail du rapport porte le lien de rendez-vous, en texte et en HTML", () => {
  const m = courrielRapport(OUTIL);
  assert.equal(LIBELLE_DIAGNOSTIC, "Demander un diagnostic gratuit");
  assert.ok(m.text.includes(`${LIBELLE_DIAGNOSTIC} : ${CONTACT_HREF}`));
  assert.ok(m.html.includes(`<a href="${CONTACT_HREF}"`));
  assert.match(m.html, new RegExp(`<a href="${CONTACT_HREF}"[^>]*>${LIBELLE_DIAGNOSTIC}</a>`));
});

test("le mail du rapport garde le lien vers l'outil et n'annonce pas plus de 10 réponses", () => {
  const m = courrielRapport(OUTIL);
  assert.equal(m.subject, "L'analyse de vos avis Google");
  assert.ok(m.text.includes(OUTIL) && m.html.includes(`href="${OUTIL}"`));
  assert.match(m.text, /10 au maximum/);
  assert.match(m.html, /10 au maximum/);
});

test("le mail du rapport appelle le rendez-vous « diagnostic », jamais « audit »", () => {
  const m = courrielRapport(OUTIL);
  assert.doesNotMatch(m.text + m.html, /audit/i);
});
