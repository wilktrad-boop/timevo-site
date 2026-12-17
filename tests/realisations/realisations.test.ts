import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { REALISATIONS, SITES_WEB, SITES_WEB_SLUGS } from "../../lib/realisations.ts";

const messages = (locale: string) => JSON.parse(readFileSync(`messages/${locale}.json`, "utf8"));

test("chaque réalisation a sa fiche dans les deux langues et sa capture", () => {
  for (const locale of ["fr", "en"]) {
    const items = messages(locale).realisations.items;
    assert.equal(items.length, REALISATIONS.length, `realisations.items (${locale})`);
    for (const item of items) {
      assert.ok(item.meta && item.title && item.description && item.chips.length, `fiche incomplète (${locale})`);
    }
  }
  for (const site of REALISATIONS) {
    assert.ok(existsSync(`public${site.image}`), `capture absente : ${site.image}`);
  }
});

test("la page Création de site web montre ses quatre exemples, chacun relié à sa fiche", () => {
  assert.deepEqual(SITES_WEB.map(site => site.slug), [...SITES_WEB_SLUGS]);
  const items = messages("fr").realisations.items;
  assert.deepEqual(SITES_WEB.map(site => items[site.index].title),
    ["Mon Espace Piscine", "Yannick Hulin", "Agence de Traduction Juridique", "Deus Ex Machina Théâtre"]);
});

test("la page Création de site web n'affiche ni prix ni scénario chiffré", () => {
  for (const locale of ["fr", "en"]) {
    const page = messages(locale).services["sites-web"];
    assert.equal(page.case, undefined, `scénario type encore présent (${locale})`);
    assert.doesNotMatch(JSON.stringify(page), /€|\beuros?\b/i, `prix affiché (${locale})`);
    assert.ok(page.realisations.h2, `bloc réalisations absent (${locale})`);
  }
});
