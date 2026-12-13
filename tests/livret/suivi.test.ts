import test from "node:test";
import assert from "node:assert/strict";
import { suivre, attributsClicDiagnostic, EVENEMENTS_LIVRET } from "../../lib/livret/suivi.ts";

const g = globalThis as { rybbit?: unknown };

test("suivre transmet le nom et les propriétés au script de mesure", () => {
  const recus: unknown[] = [];
  g.rybbit = { event: (nom: string, props: unknown) => recus.push([nom, props]) };
  try {
    suivre(EVENEMENTS_LIVRET.outilOuvert, { code_verifie: "oui" });
    suivre(EVENEMENTS_LIVRET.pdfTelecharge);
  } finally {
    delete g.rybbit;
  }
  assert.deepEqual(recus, [["livret_outil_ouvert", { code_verifie: "oui" }], ["livret_pdf_telecharge", {}]]);
});

test("suivre ne fait rien, et ne lève rien, sans script de mesure ou si celui-ci échoue", () => {
  assert.doesNotThrow(() => suivre(EVENEMENTS_LIVRET.codeDemande));
  g.rybbit = { event: () => { throw new Error("bloqué"); } };
  try {
    assert.doesNotThrow(() => suivre(EVENEMENTS_LIVRET.codeDemande));
  } finally {
    delete g.rybbit;
  }
});

test("le clic sur le rendez-vous porte l'événement et son emplacement en attributs", () => {
  assert.deepEqual(attributsClicDiagnostic("bande"), {
    "data-rybbit-event": "livret_clic_diagnostic",
    "data-rybbit-prop-emplacement": "bande",
  });
  assert.equal(attributsClicDiagnostic("encart")["data-rybbit-prop-emplacement"], "encart");
});

test("les noms d'événements sont distincts et préfixés « livret_ »", () => {
  const noms = Object.values(EVENEMENTS_LIVRET);
  assert.equal(new Set(noms).size, noms.length);
  for (const n of noms) assert.match(n, /^livret_[a-z_]+$/);
});
