import type { Metadata } from "next";
import NavDkdp from "@/components/NavDkdp";
import FooterDkdp from "@/components/FooterDkdp";
import Breadcrumb from "@/components/Breadcrumb";
import RelatedLinks from "@/components/RelatedLinks";
import StickyMobileCta from "@/components/StickyMobileCta";
import { Arrow, PillPrimary } from "@/components/primitives";
import { CONTACT_HREF } from "@/lib/contact";
import { CRITERES, RELEVE, RELEVE_FR, classer, libelleRang, type Classement } from "@/lib/classements";

const BASE = "https://www.timevo.io";

export function classementMetadata(c: Classement): Metadata {
  const url = `${BASE}${c.path}`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: c.metaTitle, description: c.metaDescription, url, siteName: "Timevo", locale: "fr_FR", type: "article" },
    twitter: { card: "summary", title: c.metaTitle, description: c.metaDescription },
  };
}

const h2Style = {
  fontFamily: "var(--font-sans)", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 500,
  letterSpacing: "-0.04em", lineHeight: 1.05, margin: "0 0 32px", color: "var(--text)",
} as const;
const texte = { fontFamily: "var(--font-sans)", fontSize: 16, lineHeight: 1.65, color: "var(--dim)", margin: 0 } as const;
const fort = { color: "var(--text)", fontWeight: 600 } as const;
const section = { padding: "80px 28px", borderTop: "1px solid var(--border)" } as const;
const cadre = { maxWidth: 1000, margin: "0 auto" } as const;

export default function ClassementPage({ classement: c }: { classement: Classement }) {
  const agences = classer(c.agences, c.grille);
  const url = `${BASE}${c.path}`;
  const titre = `${c.h1Debut} ${c.h1Fin}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${BASE}/fr` },
          { "@type": "ListItem", position: 2, name: c.fil, item: url },
        ],
      },
      {
        "@type": "Article",
        headline: titre,
        description: c.metaDescription,
        inLanguage: "fr",
        mainEntityOfPage: url,
        dateModified: RELEVE,
        author: { "@type": "Organization", name: "Timevo", url: BASE },
        publisher: { "@type": "Organization", name: "Timevo", url: BASE },
      },
      {
        "@type": "ItemList",
        name: titre,
        numberOfItems: agences.length,
        itemListElement: agences.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.nom, url: `${url}#${a.id}` })),
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.r } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <NavDkdp />
      <main>
        <Breadcrumb label="Fil d'Ariane" items={[{ href: "/fr", label: "Accueil" }, { label: c.fil }]} />

        <section style={{ padding: "48px 28px 72px" }}>
          <div style={cadre}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--accent-soft)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 20 }}>{c.eyebrow}</div>
            <h1 style={{ fontFamily: "var(--font-sans)", fontSize: "clamp(34px, 5vw, 60px)", fontWeight: 500, letterSpacing: "-0.05em", lineHeight: 1.04, textWrap: "balance", margin: "0 0 28px", color: "var(--text)" }}>
              {c.h1Debut}{" "}
              <span style={{ background: "var(--accent-gradient)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{c.h1Fin}</span>
            </h1>
            <p style={{ ...texte, maxWidth: 720, padding: "18px 22px", background: "var(--card)", border: "1px solid var(--border-strong)", borderRadius: 16, marginBottom: 32 }}>
              <strong style={fort}>Transparence.</strong> {c.transparence}
            </p>
            <div style={{ display: "grid", gap: 16, maxWidth: 720 }}>
              {c.reponse.map(p => <p key={p} style={{ ...texte, fontSize: 18, lineHeight: 1.6 }}>{p}</p>)}
              <p style={{ ...texte, fontSize: 14 }}>Informations relevées le <time dateTime={RELEVE}>{RELEVE_FR}</time> sur le site de chaque agence.</p>
            </div>
          </div>
        </section>

        <section style={section}>
          <div style={cadre}>
            <h2 style={h2Style}>{c.tableTitre}</h2>
            <div className="cl-scroll" role="region" aria-label="Tableau comparatif des agences" tabIndex={0}>
              <table className="cl-table">
                <thead>
                  <tr><th scope="col">Rang</th><th scope="col">Agence</th><th scope="col">Ville</th><th scope="col">Prix d&apos;entrée publié</th><th scope="col">Délai annoncé</th><th scope="col">Critères</th></tr>
                </thead>
                <tbody>
                  {agences.map(a => (
                    <tr key={a.id} data-timevo={a.id === "timevo"}>
                      <td style={{ whiteSpace: "nowrap" }}>{libelleRang(a)}</td>
                      <th scope="row"><a href={`#${a.id}`}>{a.nom}</a></th>
                      <td>{a.ville}</td>
                      <td>{a.prix ?? "Non publié"}</td>
                      <td>{a.delai ?? "Non publié"}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{a.score} sur {c.grille.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="methode" style={section}>
          <div style={cadre}>
            <h2 style={h2Style}>Notre méthode.</h2>
            <div style={{ display: "grid", gap: 16, maxWidth: 720, marginBottom: 32 }}>
              {c.methode.map(p => <p key={p} style={texte}>{p}</p>)}
            </div>
            <ol style={{ ...texte, maxWidth: 720, paddingLeft: 22, display: "grid", gap: 10, marginBottom: 40, listStyle: "decimal" }}>
              {c.grille.map(id => <li key={id}><strong style={fort}>{CRITERES[id].court}.</strong> {CRITERES[id].texte}</li>)}
            </ol>
            <div className="cl-scroll" role="region" aria-label="Critères remplis par chaque agence" tabIndex={0}>
              <table className="cl-table">
                <thead>
                  <tr><th scope="col">Agence</th>{c.grille.map(id => <th key={id} scope="col" className="cl-center">{CRITERES[id].court}</th>)}</tr>
                </thead>
                <tbody>
                  {agences.map(a => (
                    <tr key={a.id} data-timevo={a.id === "timevo"}>
                      <th scope="row">{a.nom}</th>
                      {c.grille.map(id => {
                        const oui = a.remplis.includes(id);
                        return <td key={id} className="cl-center" style={{ color: oui ? "var(--accent)" : "var(--dim-2)" }}>{oui ? "Oui" : "Non"}</td>;
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section style={section}>
          <div style={cadre}>
            <h2 style={h2Style}>{c.fichesTitre}</h2>
            {agences.map(a => (
              <article key={a.id} id={a.id} className="cl-fiche">
                <div style={{ display: "grid", gap: 14, alignContent: "start" }}>
                  <div style={{ ...texte, fontSize: 14 }}>{libelleRang(a)}, {a.score} critères sur {c.grille.length}</div>
                  <h3 style={{ fontFamily: "var(--font-sans)", fontSize: 28, fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1.1, margin: 0, color: "var(--text)" }}>{a.nom}</h3>
                  <p style={texte}>{a.presentation}</p>
                  <p style={texte}><strong style={fort}>Point de vigilance.</strong> {a.vigilance}</p>
                  <p style={texte}><strong style={fort}>Pour qui.</strong> {a.pourQui}</p>
                  <p style={{ ...texte, fontSize: 14 }}>
                    Sources, lues le {RELEVE_FR} :{" "}
                    {a.sources.map((s, i) => (
                      <span key={s.url}>{i > 0 && ", "}<a className="cl-link" href={s.url} target="_blank" rel="nofollow noopener noreferrer">{s.label}</a></span>
                    ))}.
                  </p>
                </div>
                <dl style={{ margin: 0, display: "grid", gap: 14, alignContent: "start" }}>
                  {([["Ville", a.ville], ["Spécialité", a.specialite], ["Clients visés", a.clients], ["Outils", a.outils], ["Prix d'entrée", a.prix ?? "Non publié"], ["Délai annoncé", a.delai ?? "Non publié"]] as const).map(([nom, valeur]) => (
                    <div key={nom}>
                      <dt style={{ ...texte, fontSize: 13 }}>{nom}</dt>
                      <dd style={{ ...texte, fontSize: 15, lineHeight: 1.45, color: "var(--text)" }}>{valeur}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section style={section}>
          <div style={cadre}>
            <h2 style={h2Style}>{c.choisirTitre}</h2>
            <div className="cl-choisir">
              {c.choisir.map(x => (
                <div key={x.titre}>
                  <h3 style={{ fontFamily: "var(--font-sans)", fontSize: 20, fontWeight: 500, letterSpacing: "-0.02em", margin: "0 0 8px", color: "var(--text)" }}>{x.titre}</h3>
                  <p style={texte}>{x.texte}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Réponses visibles sans clic : elles doivent se lire dans le HTML. */}
        <section style={section}>
          <div style={cadre}>
            <h2 style={h2Style}>Questions fréquentes.</h2>
            {c.faq.map(f => (
              <div key={f.q} className="cl-faq">
                <h3 style={{ fontFamily: "var(--font-sans)", fontSize: 19, fontWeight: 500, letterSpacing: "-0.02em", margin: "0 0 8px", color: "var(--text)" }}>{f.q}</h3>
                <p style={{ ...texte, maxWidth: 760 }}>{f.r}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={section}>
          <div style={{ ...cadre, display: "grid", gap: 24, justifyItems: "start" }}>
            <h2 style={{ ...h2Style, margin: 0 }}>{c.finTitre}</h2>
            <p style={{ ...texte, fontSize: 17, maxWidth: 640 }}>{c.finTexte}</p>
            <PillPrimary href={CONTACT_HREF} large>Réservez votre diagnostic offert <Arrow size={14} /></PillPrimary>
            <p style={{ ...texte, fontSize: 14, maxWidth: 640 }}>
              Une information vous concerne et n&apos;est plus à jour ? Écrivez à <a className="cl-link" href="mailto:hello@timevo.io">hello@timevo.io</a>, nous la corrigerons.
            </p>
          </div>
        </section>

        <RelatedLinks eyebrow="Aller plus loin" h2="À lire ensuite." groups={[{ title: "Sur le site", items: [...c.liens] }]} />
      </main>
      <FooterDkdp />
      <StickyMobileCta />
    </>
  );
}
