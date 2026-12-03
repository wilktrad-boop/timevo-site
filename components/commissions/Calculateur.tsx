"use client";

import { useActionState, useState } from "react";
import { envoyerDetail, type EnvoiState } from "@/app/[locale]/ressources/commission-airbnb-booking/actions";
import { COMMISSIONS, LOGEMENTS_OPTIONS } from "@/lib/ressources";
import { DEFAUTS, calculer, euros, lireSaisie, pourcent, scenario, type Saisie } from "@/lib/commissions/calcul";
import { Arrow } from "../primitives";

const O = COMMISSIONS.outil;
const E = COMMISSIONS.envoi;

const label = { display: "block", fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600, color: "var(--text)", marginBottom: 8 } as const;
const input = {
  width: "100%", boxSizing: "border-box", padding: "12px 14px", background: "var(--bg)", color: "var(--text)",
  border: "1px solid var(--border-strong)", borderRadius: 12, fontFamily: "var(--font-sans)", fontSize: 15,
} as const;
const cadre = { background: "var(--card)", border: "1px solid var(--border)", borderRadius: 24, padding: 28 } as const;
const petit = { fontFamily: "var(--font-sans)", fontSize: 13, lineHeight: 1.5, color: "var(--dim)" } as const;
const titre = { fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600, color: "var(--text)", margin: "0 0 14px" } as const;
const mono = { fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--accent-soft)", letterSpacing: "0.12em", textTransform: "uppercase" } as const;
const erreurStyle = { fontFamily: "var(--font-sans)", fontSize: 13, color: "#ff8a8a", margin: "8px 0 0" } as const;
const chiffre = { fontFamily: "var(--font-sans)", fontSize: 20, fontWeight: 500, color: "var(--text)", fontVariantNumeric: "tabular-nums" } as const;

/** Un taux par défaut, écrit comme le visiteur l'écrirait : « 15,5 ». */
const fr = (n: number) => String(n).replace(".", ",");

function Champ({ id, libelle, valeur, onChange, exemple, invalide }: {
  id: string; libelle: string; valeur: string; onChange: (v: string) => void; exemple?: string; invalide?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} style={label}>{libelle}</label>
      <input id={id} type="text" inputMode="decimal" autoComplete="off" value={valeur} placeholder={exemple}
        onChange={e => onChange(e.target.value)} aria-invalid={invalide || undefined} style={input} />
    </div>
  );
}

function Ligne({ nom, revenus, cout }: { nom: string; revenus: number; cout: number }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, padding: "12px 0", borderTop: "1px solid var(--border)" }}>
      <span style={{ fontFamily: "var(--font-sans)", fontSize: 15, color: "var(--text)" }}>
        {nom} <span style={{ ...petit, marginLeft: 6 }}>{O.surRevenus} {euros(revenus)}</span>
      </span>
      <span style={{ ...chiffre, fontSize: 16 }}>{euros(cout)}</span>
    </div>
  );
}

export default function Calculateur() {
  const [revenus, setRevenus] = useState("");
  const [partAirbnb, setPartAirbnb] = useState("");
  const [partBooking, setPartBooking] = useState("");
  const [tauxAirbnb, setTauxAirbnb] = useState(fr(DEFAUTS.tauxAirbnb));
  const [tauxBooking, setTauxBooking] = useState(fr(DEFAUTS.tauxBooking));
  const [tauxPaiement, setTauxPaiement] = useState(fr(DEFAUTS.tauxPaiement));
  const [tva, setTva] = useState(false);
  // Part de direct choisie au curseur ; null tant que le visiteur n'y a pas touché.
  const [vise, setVise] = useState<number | null>(null);

  // Une part laissée vide vaut 0 dès que l'autre est remplie.
  const pret = revenus.trim() !== "" && (partAirbnb.trim() !== "" || partBooking.trim() !== "");
  const lu = pret
    ? lireSaisie({ revenus, partAirbnb: partAirbnb.trim() || "0", partBooking: partBooking.trim() || "0", tauxAirbnb, tauxBooking, tauxPaiement, tvaNonRecuperee: tva, directVise: "0" })
    : null;
  const champFautif = lu && "erreur" in lu ? lu.erreur : null;
  const base: Saisie | null = lu && !("erreur" in lu) ? lu : null;

  const actuel = base ? calculer(base) : null;
  const directMin = actuel ? Math.min(100, Math.ceil(actuel.partDirecte - 1e-9)) : 0;
  const directVise = Math.min(100, Math.max(directMin, vise ?? directMin + 20));
  const saisie: Saisie | null = base ? { ...base, directVise } : null;
  const sc = saisie ? scenario(saisie, directVise) : null;
  const toutDirect = actuel ? actuel.partDirecte >= 100 : false;

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div className="com-grid">
        <div className="com-cadre" style={{ ...cadre, display: "grid", gap: 28 }}>
          <div>
            <div style={{ ...mono, marginBottom: 16 }}>{O.saisieTitre}</div>
            <Champ id="com-revenus" libelle={O.revenus} valeur={revenus} onChange={setRevenus} exemple={O.revenusExemple} invalide={champFautif === "revenus"} />
            <p style={{ ...petit, margin: "8px 0 0" }}>{O.revenusAide}</p>
            {champFautif === "revenus" && <p role="alert" style={erreurStyle}>{O.erreurs.revenus}</p>}
          </div>

          <div>
            <p style={titre}>{O.partsTitre}</p>
            <div className="com-champs">
              <Champ id="com-part-airbnb" libelle={O.partAirbnb} valeur={partAirbnb} onChange={setPartAirbnb} exemple="ex. 60" invalide={champFautif === "parts"} />
              <Champ id="com-part-booking" libelle={O.partBooking} valeur={partBooking} onChange={setPartBooking} exemple="ex. 30" invalide={champFautif === "parts"} />
              <div>
                <div style={label}>{O.partDirecte}</div>
                <div style={{ ...input, background: "var(--card-soft)", borderColor: "var(--border)", color: actuel ? "var(--text)" : "var(--dim)" }}>
                  {actuel ? pourcent(actuel.partDirecte) : O.partDirecteAide}
                </div>
              </div>
            </div>
            {champFautif === "parts" && <p role="alert" style={erreurStyle}>{O.erreurs.parts}</p>}
          </div>

          <div>
            <p style={titre}>{O.tauxTitre}</p>
            <div className="com-champs">
              <Champ id="com-taux-airbnb" libelle={O.tauxAirbnb} valeur={tauxAirbnb} onChange={setTauxAirbnb} invalide={champFautif === "taux"} />
              <Champ id="com-taux-booking" libelle={O.tauxBooking} valeur={tauxBooking} onChange={setTauxBooking} invalide={champFautif === "taux"} />
              <Champ id="com-taux-paiement" libelle={O.tauxPaiement} valeur={tauxPaiement} onChange={setTauxPaiement} invalide={champFautif === "taux"} />
            </div>
            {champFautif === "taux" && <p role="alert" style={erreurStyle}>{O.erreurs.taux}</p>}
            <p style={{ ...petit, margin: "10px 0 16px" }}>{O.tauxAide}</p>
            <label style={{ display: "flex", gap: 12, alignItems: "flex-start", cursor: "pointer" }}>
              <input type="checkbox" checked={tva} onChange={e => setTva(e.target.checked)}
                style={{ marginTop: 3, width: 16, height: 16, accentColor: "var(--accent)", flexShrink: 0 }} />
              <span style={{ ...petit, color: "var(--text)" }}>{O.tva}</span>
            </label>
          </div>
        </div>

        <div className="com-cadre" aria-live="polite" style={{ ...cadre, display: "grid", gap: 24 }}>
          <div>
            <div style={{ ...mono, marginBottom: 16 }}>{O.resultatTitre}</div>
            {actuel ? (
              <>
                <div style={{
                  fontFamily: "var(--font-sans)", fontSize: "clamp(44px, 6vw, 68px)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 1,
                  background: "var(--accent-gradient)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
                  fontVariantNumeric: "tabular-nums", width: "fit-content",
                }}>{euros(actuel.total)}</div>
                <p style={{ ...petit, fontSize: 15, margin: "12px 0 20px" }}>
                  {pourcent(actuel.partDesRevenus)} {O.partDesRevenus} · {euros(actuel.parMois)} {O.parMois}
                </p>
                <Ligne nom={O.ligneAirbnb} revenus={actuel.airbnb.revenus} cout={actuel.airbnb.cout} />
                <Ligne nom={O.ligneBooking} revenus={actuel.booking.revenus} cout={actuel.booking.cout} />
                <Ligne nom={O.ligneDirect} revenus={actuel.direct.revenus} cout={actuel.direct.cout} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, padding: "12px 0 0", borderTop: "1px solid var(--border-strong)" }}>
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 600, color: "var(--text)" }}>{O.net}</span>
                  <span style={{ ...chiffre, fontSize: 16, fontWeight: 600 }}>{euros(actuel.net)}</span>
                </div>
              </>
            ) : (
              <p style={{ ...petit, fontSize: 15, margin: 0 }}>{O.resultatVide}</p>
            )}
          </div>

          {actuel && sc && (
            <div style={{ background: "var(--card-soft)", borderRadius: 16, padding: 20 }}>
              <p style={{ ...titre, fontSize: 15 }}>{O.scenarioTitre}</p>
              {toutDirect ? (
                <p style={{ ...petit, margin: 0 }}>{O.toutDirect}</p>
              ) : (
                <>
                  <label htmlFor="com-direct" style={{ ...label, display: "flex", justifyContent: "space-between", fontWeight: 400, color: "var(--dim)" }}>
                    <span>{O.scenarioCurseur}</span>
                    <span style={{ color: "var(--text)", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{pourcent(directVise)}</span>
                  </label>
                  <input id="com-direct" className="com-range" type="range" min={directMin} max={100} step={1} value={directVise}
                    onChange={e => setVise(Number(e.target.value))} />
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12, margin: "16px 0 14px" }}>
                    <div>
                      <div style={petit}>{O.scenarioCout}</div>
                      <div style={{ ...chiffre, marginTop: 4 }}>{euros(sc.resultat.total)}</div>
                    </div>
                    <div>
                      <div style={petit}>{O.scenarioEcart}</div>
                      <div style={{ ...chiffre, marginTop: 4, color: "var(--accent)" }}>
                        {Math.round(sc.ecart) > 0 ? euros(sc.ecart) : O.scenarioAucun}
                      </div>
                      {Math.round(sc.ecart) > 0 && <div style={{ ...petit, marginTop: 2 }}>{O.scenarioEcartUnite}</div>}
                    </div>
                  </div>
                  <p style={{ ...petit, margin: 0 }}>{O.scenarioReserve}</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {saisie && <Envoi saisie={saisie} />}
    </div>
  );
}

function Envoi({ saisie }: { saisie: Saisie }) {
  const [state, action, pending] = useActionState<EnvoiState, FormData>(envoyerDetail, { status: "idle" });
  // « Modifier mes chiffres et renvoyer » : on rouvre le formulaire sans perdre le calcul.
  const [rouvert, setRouvert] = useState<EnvoiState | null>(null);

  if (state.status === "ok" && rouvert !== state) {
    return (
      <div className="com-cadre" role="status" style={cadre}>
        <h2 style={{ fontFamily: "var(--font-sans)", fontSize: 26, fontWeight: 500, letterSpacing: "-0.03em", margin: "0 0 12px", color: "var(--text)" }}>{E.successTitle}</h2>
        <p style={{ ...petit, fontSize: 15, margin: "0 0 16px" }}>
          {E.successText} <strong style={{ color: "var(--text)", fontWeight: 600 }}>{state.email}</strong>. {E.successAide}
        </p>
        <button type="button" onClick={() => setRouvert(state)}
          style={{ background: "none", border: "none", padding: 0, cursor: "pointer", fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--accent-soft)" }}>
          {E.refaire}
        </button>
      </div>
    );
  }

  const err = state.status === "erreur" ? state : null;
  const v = err?.valeurs;
  const champ = (c: "email" | "logements" | "consent") =>
    err?.champ === c ? <p id={`com-${c}-erreur`} style={erreurStyle}>{E.erreurs[c]}</p> : null;
  const general = err && err.champ !== "email" && err.champ !== "logements" && err.champ !== "consent" ? E.erreurs[err.champ] : null;

  return (
    <div className="com-cadre" style={cadre}>
      <h2 style={{ fontFamily: "var(--font-sans)", fontSize: 26, fontWeight: 500, letterSpacing: "-0.03em", margin: "0 0 8px", color: "var(--text)" }}>{E.h2}</h2>
      <p style={{ ...petit, fontSize: 15, margin: "0 0 24px", maxWidth: 620 }}>{E.texte}</p>

      {/* La clé change à chaque erreur : le formulaire se remonte avec les valeurs renvoyées. */}
      <form key={err ? JSON.stringify(err.valeurs) + err.champ : "vide"} action={action} noValidate
        style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 620 }}>
        {/* Champ piège pour les robots : hors écran, ignoré par les lecteurs d'écran. */}
        <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
          <label>Site web <input type="text" name="site" tabIndex={-1} autoComplete="off" /></label>
        </div>

        {/* La saisie du calcul : le serveur refait le calcul à partir de ces valeurs. */}
        <input type="hidden" name="revenus" value={saisie.revenus} />
        <input type="hidden" name="partAirbnb" value={saisie.partAirbnb} />
        <input type="hidden" name="partBooking" value={saisie.partBooking} />
        <input type="hidden" name="tauxAirbnb" value={saisie.tauxAirbnb} />
        <input type="hidden" name="tauxBooking" value={saisie.tauxBooking} />
        <input type="hidden" name="tauxPaiement" value={saisie.tauxPaiement} />
        <input type="hidden" name="tvaNonRecuperee" value={saisie.tvaNonRecuperee ? "on" : ""} />
        <input type="hidden" name="directVise" value={saisie.directVise} />

        <div className="com-envoi">
          <div>
            <label htmlFor="com-email" style={label}>{E.email}</label>
            <input id="com-email" name="email" type="email" required autoComplete="email" inputMode="email" defaultValue={v?.email}
              aria-invalid={err?.champ === "email"} aria-describedby={err?.champ === "email" ? "com-email-erreur" : undefined} style={input} />
            {champ("email")}
          </div>
          <div>
            <label htmlFor="com-logements" style={label}>{E.logements}</label>
            <select id="com-logements" name="logements" required defaultValue={v?.logements ?? ""}
              aria-invalid={err?.champ === "logements"} aria-describedby={err?.champ === "logements" ? "com-logements-erreur" : undefined} style={input}>
              <option value="" disabled>{E.logementsPlaceholder}</option>
              {LOGEMENTS_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            {champ("logements")}
          </div>
        </div>

        <div>
          <label style={{ display: "flex", gap: 12, alignItems: "flex-start", cursor: "pointer" }}>
            <input name="consent" type="checkbox" required defaultChecked={v?.consent}
              aria-invalid={err?.champ === "consent"} aria-describedby={err?.champ === "consent" ? "com-consent-erreur" : undefined}
              style={{ marginTop: 3, width: 16, height: 16, accentColor: "var(--accent)", flexShrink: 0 }} />
            <span style={petit}>
              {E.consent}{" "}
              <a href="/fr/politique-de-confidentialite" style={{ color: "var(--accent-soft)" }}>{E.privacy}</a>.
            </span>
          </label>
          {champ("consent")}
        </div>

        {general && <p role="alert" style={{ ...erreurStyle, margin: 0, fontSize: 14 }}>{general}</p>}

        <button type="submit" disabled={pending} style={{
          alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 10,
          padding: "14px 24px", borderRadius: 999, border: "none", cursor: pending ? "wait" : "pointer",
          background: "var(--accent-gradient)", color: "#fff",
          fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 600, opacity: pending ? 0.7 : 1,
        }}>
          {pending ? E.pending : E.submit} {!pending && <Arrow color="#fff" size={14} />}
        </button>
      </form>
    </div>
  );
}
