import test from "node:test";
import assert from "node:assert/strict";
import { courrielLivret } from "../../lib/livret/courriel.ts";
import { courrielRapport } from "../../lib/avis/courriel.ts";
import { RENDEZ_VOUS } from "../../lib/courriel.ts";
import { CONTACT_HREF, LIBELLE_DIAGNOSTIC } from "../../lib/contact.ts";

const OUTIL = "https://www.timevo.io/fr/ressources/livret-accueil-airbnb/creer";

test("le mail du livret porte le lien de rendez-vous, en texte et en HTML", () => {
  const m = courrielLivret(OUTIL);
  assert.equal(LIBELLE_DIAGNOSTIC, "Demander un diagnostic gratuit");
  assert.ok(m.text.includes(`${LIBELLE_DIAGNOSTIC} : ${CONTACT_HREF}`));
  assert.match(m.html, new RegExp(`<a href="${CONTACT_HREF}"[^>]*>${LIBELLE_DIAGNOSTIC}</a>`));
});

test("le mail du livret garde son sujet, la pièce jointe annoncée et le lien vers l'outil", () => {
  const m = courrielLivret(OUTIL);
  assert.equal(m.subject, "Votre livret d'accueil");
  assert.match(m.text, /Voici votre livret d'accueil, en pièce jointe\./);
  assert.ok(m.text.includes(OUTIL) && m.html.includes(`href="${OUTIL}"`));
  assert.match(m.text, /depuis le même navigateur/);
});

test("le mail du livret appelle le rendez-vous « diagnostic », jamais « audit », et n'annonce aucun prix", () => {
  const m = courrielLivret(OUTIL);
  assert.doesNotMatch(m.text + m.html, /audit/i);
  assert.doesNotMatch(m.text + m.html, /€|euros?\b/i);
});

test("le lien de rendez-vous est le même, au caractère près, dans les deux mails des ressources", () => {
  const livret = courrielLivret(OUTIL);
  const avis = courrielRapport("https://www.timevo.io/fr/ressources/repondre-avis-google");
  for (const m of [livret, avis]) {
    assert.ok(m.text.includes(RENDEZ_VOUS.text));
    assert.ok(m.html.includes(RENDEZ_VOUS.html.join("\n")));
    assert.ok(m.text.endsWith("L'équipe Timevo"));
  }
});
