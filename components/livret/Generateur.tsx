"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ETAPES, type Champ } from "@/lib/livret/contenu";
import {
  brouillonVide, restaurerBrouillon, construireLivret, nomFichier, couleurValide,
  CLE_BROUILLON, type LivretData,
} from "@/lib/livret/livret";
import Apercu from "./Apercu";
import AccesGenerateur, { type Acces } from "./Acces";
import { envoyerPdf } from "@/app/[locale]/ressources/livret-accueil-airbnb/creer/actions";

const CLE_ACCES = "timevo-livret-acces-v1";

function lireAcces(): Acces | null {
  try {
    const a = JSON.parse(window.localStorage.getItem(CLE_ACCES) ?? "null");
    return a && typeof a.email === "string" && (typeof a.acces === "string" || a.acces === null) ? a : null;
  } catch {
    return null;
  }
}
import { Arrow } from "../primitives";
import { CONTACT_HREF, LIBELLE_DIAGNOSTIC } from "@/lib/contact";
import { suivre, attributsClicDiagnostic, EVENEMENTS_LIVRET } from "@/lib/livret/suivi";

const LOGO_MAX = 1024 * 1024;
/** Photo brute acceptée avant réduction (une photo de téléphone pèse 3 à 8 Mo). */
const PHOTO_BRUTE_MAX = 20 * 1024 * 1024;
/** Plus grand côté de la photo réduite : net en A4, léger dans le brouillon. */
const PHOTO_COTE_MAX = 1600;

/**
 * Réduit la photo et la réencode en JPEG. Le réencodage retire aussi les
 * métadonnées du fichier d'origine (position GPS, appareil) : elles ne
 * finissent ni dans le brouillon ni dans le PDF.
 */
function reduirePhoto(fichier: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(fichier);
    const img = new window.Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      if (!img.naturalWidth) { reject(new Error("illisible")); return; }
      const echelle = Math.min(1, PHOTO_COTE_MAX / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.naturalWidth * echelle);
      canvas.height = Math.round(img.naturalHeight * echelle);
      const ctx = canvas.getContext("2d");
      if (!ctx) { reject(new Error("canvas")); return; }
      ctx.fillStyle = "#ffffff"; // fond blanc sous les PNG transparents
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("illisible")); };
    img.src = url;
  });
}

const label = { display: "block", fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600, color: "var(--text)", marginBottom: 6 } as const;
const champStyle = {
  width: "100%", boxSizing: "border-box", padding: "11px 13px", background: "var(--bg)", color: "var(--text)",
  border: "1px solid var(--border-strong)", borderRadius: 12, fontFamily: "var(--font-sans)", fontSize: 15, lineHeight: 1.5,
} as const;
const bouton = {
  display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 20px", borderRadius: 999, cursor: "pointer",
  fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 600,
} as const;

function lire(): LivretData {
  try {
    const brut = window.localStorage.getItem(CLE_BROUILLON);
    return brut ? restaurerBrouillon(JSON.parse(brut)) : brouillonVide();
  } catch {
    return brouillonVide();
  }
}

const VIDE_JSON = JSON.stringify(brouillonVide());

function ecrire(data: LivretData) {
  try {
    const json = JSON.stringify(data);
    if (json === VIDE_JSON) window.localStorage.removeItem(CLE_BROUILLON);
    else window.localStorage.setItem(CLE_BROUILLON, json);
  } catch { /* stockage indisponible : pas de brouillon */ }
}

function ChampSaisie({ c, valeur, onChange }: { c: Champ; valeur: string; onChange: (v: string) => void }) {
  const id = `livret-${c.id}`;
  const commun = { id, name: c.id, value: valeur, placeholder: c.exemple, onChange: (e: { target: { value: string } }) => onChange(e.target.value), style: champStyle };
  return (
    <div>
      <label htmlFor={id} style={label}>
        {c.label}
        {c.type === "liste" && <span style={{ fontWeight: 400, color: "var(--dim)" }}> · une ligne par élément</span>}
      </label>
      {c.type === "court" ? <input type="text" maxLength={300} {...commun} /> : <textarea rows={c.type === "liste" ? 5 : 3} maxLength={4000} {...commun} />}
    </div>
  );
}

export default function Generateur() {
  const [data, setData] = useState<LivretData>(brouillonVide);
  const [charge, setCharge] = useState(false);
  const [etape, setEtape] = useState(0);
  const [onglet, setOnglet] = useState<"saisie" | "apercu">("saisie");
  const [erreurLogo, setErreurLogo] = useState("");
  const [pdfEtat, setPdfEtat] = useState<"idle" | "encours" | "erreur" | "ok">("idle");
  const [confirmeEffacer, setConfirmeEffacer] = useState(false);
  const haut = useRef<HTMLDivElement>(null);
  const logoInput = useRef<HTMLInputElement>(null);
  const viderLogoInput = () => { if (logoInput.current) logoInput.current.value = ""; };
  const photoInput = useRef<HTMLInputElement>(null);
  const viderPhotoInput = () => { if (photoInput.current) photoInput.current.value = ""; };
  const [erreurPhoto, setErreurPhoto] = useState("");
  const [photoEnCours, setPhotoEnCours] = useState(false);

  const [acces, setAcces] = useState<Acces | null>(null);
  const [envoi, setEnvoi] = useState<"aucun" | "encours" | "ok" | "echec">("aucun");
  const ouvrir = useCallback((a: Acces) => {
    setAcces(a);
    // « non » : outil ouvert sans code, faute de configuration côté serveur.
    suivre(EVENEMENTS_LIVRET.outilOuvert, { code_verifie: a.acces ? "oui" : "non" });
    try { window.localStorage.setItem(CLE_ACCES, JSON.stringify(a)); } catch { /* accès redemandé à la prochaine visite */ }
  }, []);

  // Le brouillon n'est lu qu'après le montage : le rendu serveur reste identique au premier rendu client.
  useEffect(() => { setData(lire()); setAcces(lireAcces()); setCharge(true); }, []);
  useEffect(() => { if (charge) ecrire(data); }, [data, charge]);

  const livret = useMemo(() => construireLivret(data), [data]);
  const e = ETAPES[etape];
  const derniere = etape === ETAPES.length - 1;

  const maj = (id: string, v: string) => { setData(d => ({ ...d, valeurs: { ...d.valeurs, [id]: v } })); setConfirmeEffacer(false); };
  const aller = (i: number) => { setEtape(i); setPdfEtat("idle"); setConfirmeEffacer(false); haut.current?.scrollIntoView({ block: "start" }); };
  // Depuis l'aperçu : sur mobile, l'aperçu est un onglet, on revient au formulaire.
  const modifier = (i: number) => { setOnglet("saisie"); aller(i); };

  async function choisirLogo(fichier: File | undefined) {
    setErreurLogo("");
    if (!fichier) return;
    if (!["image/png", "image/jpeg"].includes(fichier.type)) { setErreurLogo("Format accepté : PNG ou JPG."); viderLogoInput(); return; }
    if (fichier.size > LOGO_MAX) { setErreurLogo("Le logo doit faire moins de 1 Mo."); viderLogoInput(); return; }
    // Le type déclaré vient du nom du fichier : on vérifie la signature réelle (PNG ou JPEG).
    const o = new Uint8Array(await fichier.slice(0, 4).arrayBuffer());
    const png = o[0] === 0x89 && o[1] === 0x50 && o[2] === 0x4e && o[3] === 0x47;
    const jpeg = o[0] === 0xff && o[1] === 0xd8 && o[2] === 0xff;
    if (!png && !jpeg) { setErreurLogo("Format accepté : PNG ou JPG."); viderLogoInput(); return; }
    const lecteur = new FileReader();
    lecteur.onload = () => {
      const dataUrl = String(lecteur.result);
      const img = new window.Image();
      img.onload = () => {
        if (img.naturalWidth > 0) setData(d => ({ ...d, marque: { ...d.marque, logo: dataUrl } }));
        else setErreurLogo("Le logo n'a pas pu être lu.");
      };
      img.onerror = () => setErreurLogo("Le logo n'a pas pu être lu.");
      img.src = dataUrl;
    };
    lecteur.onerror = () => setErreurLogo("Le logo n'a pas pu être lu.");
    lecteur.readAsDataURL(fichier);
    viderLogoInput();
  }

  async function choisirPhoto(fichier: File | undefined) {
    setErreurPhoto("");
    if (!fichier) return;
    if (!fichier.type.startsWith("image/")) { setErreurPhoto("Choisissez une photo (JPG, PNG ou WebP)."); viderPhotoInput(); return; }
    if (fichier.size > PHOTO_BRUTE_MAX) { setErreurPhoto("La photo doit faire moins de 20 Mo."); viderPhotoInput(); return; }
    setPhotoEnCours(true);
    try {
      const photo = await reduirePhoto(fichier);
      setData(d => ({ ...d, photo }));
    } catch {
      setErreurPhoto("La photo n'a pas pu être lue. Essayez en JPG ou PNG.");
    } finally {
      setPhotoEnCours(false);
      viderPhotoInput();
    }
  }

  async function telecharger() {
    setPdfEtat("encours");
    setEnvoi("aucun");
    try {
      const { genererPdf } = await import("./LivretPdf");
      const blob = await genererPdf(livret);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = nomFichier(data);
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setPdfEtat("ok");
      suivre(EVENEMENTS_LIVRET.pdfTelecharge);
      // Copie par email, à l'adresse vérifiée seulement (sans jeton : outil ouvert sans code).
      if (acces?.acces) {
        setEnvoi("encours");
        const fd = new FormData();
        fd.append("acces", acces.acces);
        fd.append("pdf", new File([blob], nomFichier(data), { type: "application/pdf" }));
        envoyerPdf(fd).then(r => setEnvoi(r.ok ? "ok" : "echec"), () => setEnvoi("echec"));
      }
    } catch (err) {
      console.error("[livret] génération PDF :", err);
      setPdfEtat("erreur");
    }
  }

  function effacer() {
    if (!confirmeEffacer) { setConfirmeEffacer(true); return; }
    try { window.localStorage.removeItem(CLE_BROUILLON); } catch { /* rien à effacer */ }
    setData(brouillonVide()); setErreurLogo(""); setErreurPhoto(""); setPdfEtat("idle"); viderLogoInput(); viderPhotoInput(); setConfirmeEffacer(false); aller(0);
  }

  // Avant le montage, rien : on ne sait pas encore si l'accès est déjà ouvert dans ce navigateur.
  if (!charge) return <div style={{ minHeight: 420 }} />;
  if (!acces) return <AccesGenerateur onOuvert={ouvrir} />;

  return (
    <div ref={haut} className="livret-gen rr-block" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 40, alignItems: "start" }}>
      <div className="livret-tabs" role="tablist" aria-label="Affichage" style={{ display: "none", gap: 8 }}>
        {(["saisie", "apercu"] as const).map(o => (
          <button key={o} type="button" role="tab" aria-selected={onglet === o} onClick={() => setOnglet(o)} style={{
            ...bouton, padding: "9px 16px", border: "1px solid var(--border-strong)",
            background: onglet === o ? "var(--card-soft)" : "transparent", color: "var(--text)",
          }}>{o === "saisie" ? "Remplir" : "Aperçu"}</button>
        ))}
      </div>

      <div className="livret-saisie" data-visible={onglet === "saisie"} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 24, padding: 28 }}>
        <ol aria-label="Étapes" style={{ display: "flex", flexWrap: "wrap", gap: 6, listStyle: "none", padding: 0, margin: "0 0 24px" }}>
          {ETAPES.map((x, i) => (
            <li key={x.id}>
              <button type="button" onClick={() => aller(i)} aria-current={i === etape ? "step" : undefined} style={{
                ...bouton, padding: "6px 12px", fontSize: 12, fontWeight: 500,
                border: `1px solid ${i === etape ? "var(--accent)" : "var(--border-strong)"}`,
                background: i === etape ? "var(--accent-tint)" : "transparent", color: "var(--text)",
              }}>{i + 1}. {x.titre}</button>
            </li>
          ))}
        </ol>

        <h2 style={{ fontFamily: "var(--font-sans)", fontSize: 26, fontWeight: 500, letterSpacing: "-0.03em", margin: "0 0 6px", color: "var(--text)" }}>{e.titre}</h2>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "var(--dim)", margin: "0 0 24px" }}>{e.intro}</p>

        <form data-etape={e.id} onSubmit={ev => ev.preventDefault()} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {etape === 0 && (
            <div className="livret-marque" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 140px", gap: 16 }}>
              <div>
                <label htmlFor="livret-logo" style={label}>Logo <span style={{ fontWeight: 400, color: "var(--dim)" }}>· PNG ou JPG, 1 Mo maximum</span></label>
                <input ref={logoInput} id="livret-logo" name="logo" type="file" accept="image/png,image/jpeg" onChange={ev => choisirLogo(ev.target.files?.[0])}
                  style={{ ...champStyle, padding: 9, fontSize: 13 }} />
                {erreurLogo && <p role="alert" style={{ color: "#ff8a8a", fontSize: 13, margin: "6px 0 0" }}>{erreurLogo}</p>}
                {data.marque.logo && (
                  <button type="button" onClick={() => { setData(d => ({ ...d, marque: { ...d.marque, logo: null } })); viderLogoInput(); }}
                    style={{ ...bouton, padding: "6px 0", border: "none", background: "none", color: "var(--accent-soft)", fontSize: 13 }}>Retirer le logo</button>
                )}
              </div>
              <div>
                <label htmlFor="livret-couleur" style={label}>Couleur</label>
                <input id="livret-couleur" name="couleur" type="color" value={data.marque.couleur}
                  onChange={ev => setData(d => ({ ...d, marque: { ...d.marque, couleur: couleurValide(ev.target.value) } }))}
                  style={{ ...champStyle, padding: 4, height: 46 }} />
              </div>
            </div>
          )}
          {etape === 0 && (
            <div>
              <label htmlFor="livret-photo" style={label}>Photo du logement <span style={{ fontWeight: 400, color: "var(--dim)" }}>· facultatif, en couverture</span></label>
              <input ref={photoInput} id="livret-photo" name="photo" type="file" accept="image/*" onChange={ev => choisirPhoto(ev.target.files?.[0])}
                style={{ ...champStyle, padding: 9, fontSize: 13 }} />
              {photoEnCours && <p role="status" style={{ color: "var(--dim)", fontSize: 13, margin: "6px 0 0" }}>Préparation de la photo…</p>}
              {erreurPhoto && <p role="alert" style={{ color: "#ff8a8a", fontSize: 13, margin: "6px 0 0" }}>{erreurPhoto}</p>}
              {data.photo && (
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 10 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- photo locale (data URL), jamais envoyée */}
                  <img src={data.photo} alt="" style={{ width: 72, height: 48, objectFit: "cover", borderRadius: 6, border: "1px solid var(--border)" }} />
                  <button type="button" onClick={() => { setData(d => ({ ...d, photo: null })); viderPhotoInput(); }}
                    style={{ ...bouton, padding: "6px 0", border: "none", background: "none", color: "var(--accent-soft)", fontSize: 13 }}>Retirer la photo</button>
                </div>
              )}
            </div>
          )}
          {e.champs.map(c => <ChampSaisie key={c.id} c={c} valeur={data.valeurs[c.id] ?? ""} onChange={v => maj(c.id, v)} />)}
        </form>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 28, alignItems: "center" }}>
          {etape > 0 && (
            <button type="button" data-action="precedent" onClick={() => aller(etape - 1)}
              style={{ ...bouton, border: "1px solid var(--border-strong)", background: "transparent", color: "var(--text)" }}>Précédent</button>
          )}
          {!derniere ? (
            <button type="button" data-action="suivant" onClick={() => aller(etape + 1)}
              style={{ ...bouton, border: "none", background: "var(--accent-gradient)", color: "#fff" }}>Suivant <Arrow color="#fff" size={13} /></button>
          ) : (
            <button type="button" data-action="telecharger" onClick={telecharger} disabled={pdfEtat === "encours"}
              style={{ ...bouton, border: "none", background: "var(--accent-gradient)", color: "#fff", opacity: pdfEtat === "encours" ? 0.7 : 1 }}>
              {pdfEtat === "encours" ? "Préparation du PDF…" : "Télécharger mon livret (PDF)"}
            </button>
          )}
        </div>
        {pdfEtat === "erreur" && (
          <p role="alert" style={{ color: "#ff8a8a", fontSize: 14, margin: "14px 0 0" }}>
            Le PDF n&apos;a pas pu être généré. <button type="button" onClick={telecharger} style={{ background: "none", border: "none", color: "var(--accent-soft)", cursor: "pointer", padding: 0, fontSize: 14 }}>Réessayer</button>
          </p>
        )}
        {pdfEtat === "ok" && (
          <>
            <p role="status" data-envoi={envoi} style={{ fontFamily: "var(--font-sans)", fontSize: 14, lineHeight: 1.5, color: "var(--dim)", margin: "14px 0 0" }}>
              Votre livret est téléchargé
              {envoi === "encours" && <>, et nous l&apos;envoyons à {acces?.email}…</>}
              {envoi === "ok" && <> et envoyé à <strong style={{ color: "var(--text)" }}>{acces?.email}</strong>.</>}
              {envoi === "echec" && <>. L&apos;envoi par email n&apos;a pas abouti : gardez le fichier téléchargé.</>}
              {envoi === "aucun" && "."}
              {" "}Il reste enregistré dans ce navigateur : vous pouvez revenir le modifier.
            </p>
            <div data-apres-telechargement style={{ background: "var(--card-soft)", border: "1px solid var(--border)", borderRadius: 16, padding: 20, marginTop: 16 }}>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 15, lineHeight: 1.5, color: "var(--text)", margin: "0 0 14px" }}>
                Ce livret, chez les conciergeries qu&apos;on accompagne, devient un guide voyageur digital avec un assistant qui répond aux voyageurs. On en parle en 30 minutes ?
              </p>
              {/* Le rendez-vous est l'action principale ; même bouton que dans le rapport de l'analyse d'avis. */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 18px", alignItems: "center" }}>
                <a href={CONTACT_HREF} target="_blank" rel="noopener noreferrer" {...attributsClicDiagnostic("encart")} style={{ display: "inline-block", padding: "12px 20px", borderRadius: 999, background: "var(--text)", color: "var(--bg)", fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 600, textDecoration: "none" }}>{LIBELLE_DIAGNOSTIC}</a>
                <a href="/fr/automatisation-pour/conciergerie" style={{ fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 600, color: "var(--accent-soft)" }}>Voir l&apos;offre conciergerie</a>
              </div>
            </div>
          </>
        )}
        <button type="button" data-action="effacer" onClick={effacer}
          style={{ ...bouton, marginTop: 20, padding: 0, border: "none", background: "none", color: "var(--dim)", fontSize: 13, fontWeight: 500 }}>
          {confirmeEffacer ? "Confirmer : tout effacer" : "Effacer mon brouillon"}
        </button>
      </div>

      <div className="livret-apercu" data-visible={onglet === "apercu"} style={{ position: "sticky", top: 96 }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--dim-2)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>
          Aperçu
        </div>
        <p data-aide-apercu style={{ fontFamily: "var(--font-sans)", fontSize: 13, lineHeight: 1.5, color: "var(--dim)", margin: "0 0 12px" }}>
          Le livret entier, toutes étapes confondues. En couleur : ce que vous remplissez à cette étape. Cliquez sur une rubrique pour la modifier.
        </p>
        <Apercu livret={livret} etapeActive={etape} nomsEtapes={ETAPES.map(x => x.titre)} onModifier={modifier} />
      </div>
    </div>
  );
}
