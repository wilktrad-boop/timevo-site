import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { CLIENTS } from "../../lib/clients.ts";

test("chaque client affiché a son fichier de logo et des dimensions cohérentes", () => {
  assert.ok(CLIENTS.length > 0);
  assert.equal(new Set(CLIENTS.map(client => client.slug)).size, CLIENTS.length, "slug en double");
  for (const client of CLIENTS) {
    assert.ok(existsSync(`public${client.logo}`), `logo absent : ${client.logo}`);
    assert.ok(client.name.trim(), `nom vide : ${client.slug}`);
    assert.ok(client.width > 0 && client.height > 0 && client.displayHeight > 0, `dimensions : ${client.slug}`);
  }
});

test("le bandeau de logos a son intitulé dans les deux langues", () => {
  for (const locale of ["fr", "en"]) {
    const messages = JSON.parse(readFileSync(`messages/${locale}.json`, "utf8"));
    assert.ok(messages.logowall.label, `logowall.label (${locale})`);
  }
});
