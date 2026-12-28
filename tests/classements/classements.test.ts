import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { CLASSEMENTS, RELEVE, classer, type Agence } from "../../lib/classements.ts";

for (const c of CLASSEMENTS) {
  const agences = classer(c.agences, c.grille);
  const contenu = JSON.stringify(c);

  test(`${c.path} : la page existe et tient dans les longueurs SEO`, () => {
    assert.ok(existsSync(`app/[locale]/${c.path.replace("/fr/", "")}/page.tsx`));
    assert.ok(c.metaTitle.length <= 51, `titre : ${c.metaTitle.length}`);
    assert.ok(c.metaDescription.length <= 155, `description : ${c.metaDescription.length}`);
  });

  test(`${c.path} : Timevo figure au milieu de la liste, avec sa ligne de transparence`, () => {
    const timevo = agences.find(a => a.id === "timevo");
    assert.ok(timevo);
    assert.ok(timevo.rang > 1);
    assert.ok(agences.some(a => a.rang > timevo.rang));
    assert.match(c.transparence, /^Timevo, qui publie ce comparatif, y figure/);
    assert.match(timevo.vigilance, /[Aa]gence récente, deux fondateurs/);
    assert.equal(timevo.prix, null);
    if (c.faq.some(f => /classée/.test(f.r))) {
      assert.ok(contenu.includes(`classée ${timevo.rang}e ex æquo`), "rang cité dans la FAQ périmé");
    }
  });

  test(`${c.path} : chaque fiche est complète, sourcée et cohérente avec sa grille`, () => {
    assert.equal(new Set(agences.map(a => a.id)).size, agences.length);
    for (const a of agences) {
      for (const champ of ["nom", "url", "ville", "specialite", "clients", "outils", "presentation", "vigilance", "pourQui"] as const) {
        assert.ok(a[champ].trim(), `${a.nom} : ${champ} vide`);
      }
      const domaine = new URL(a.url).hostname.replace(/^www\./, "");
      assert.ok(a.sources.length > 0, `${a.nom} : aucune source`);
      for (const s of a.sources) assert.equal(new URL(s.url).hostname.replace(/^www\./, ""), domaine, `${a.nom} : source hors du site de l'agence`);
      assert.equal(a.remplis.includes("prix"), a.prix !== null, `${a.nom} : prix`);
      assert.equal(a.remplis.includes("delai"), a.delai !== null, `${a.nom} : délai`);
    }
  });

  test(`${c.path} : règles éditoriales de Timevo`, () => {
    assert.doesNotMatch(contenu, /TTC|appel découverte|forward deployed|conciergerie|airbnb/i);
    assert.doesNotMatch(contenu, /c-traduction|agence-traduction-juridique|traduction juridique/i);
  });
}

test("le tri suit les critères remplis, puis l'alphabet, avec un rang partagé", () => {
  const a = (nom: string, remplis: Agence["remplis"]) => ({ ...CLASSEMENTS[0].agences[0], id: nom, nom, remplis });
  const r = classer([a("Zed", ["pme"]), a("beta", ["pme"]), a("Alpha", []), a("Tout", ["pme", "prix"])], ["pme", "prix"]);
  assert.deepEqual(r.map(x => [x.nom, x.rang, x.exAequo]), [["Tout", 1, false], ["beta", 2, true], ["Zed", 2, true], ["Alpha", 4, false]]);
});

test("la page Montpellier renvoie vers la page de service, sans reprendre son titre", () => {
  const montpellier = CLASSEMENTS[1];
  assert.ok(montpellier.liens.some(l => l.href === "/fr/agence-automatisation-montpellier"));
  assert.match(montpellier.metaTitle, /comparatif/);
  assert.match(RELEVE, /^\d{4}-\d{2}-\d{2}$/);
});
