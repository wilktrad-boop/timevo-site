"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { boiteEnvoi, clean, EMAIL_RE } from "@/lib/mail";
import { COMMISSIONS_PATH, LOGEMENTS_OPTIONS } from "@/lib/ressources";
import { calculer, euros, lireSaisie, pourcent } from "@/lib/commissions/calcul";
import { courrielCommissions } from "@/lib/commissions/courriel";
import { autoriser, magasinMemoire, magasinRedis, redisConfigure, rendre } from "@/lib/avis/limites";

/**
 * Calculateur de commissions : envoie au visiteur le détail de son calcul, et le contact à
 * Timevo. Le calcul est refait ici à partir de la saisie : rien de ce que le navigateur a
 * affiché n'est repris tel quel.
 *
 * Le mail part vers une adresse saisie librement, sans code de vérification : les envois
 * sont donc comptés par IP et par adresse (clés commissions:ip:*, commissions:email:*),
 * dans Redis quand il est configuré, en mémoire sinon. Sans boîte d'envoi (lib/mail.ts),
 * le formulaire répond « indisponible » : le résultat reste affiché à l'écran.
 */

const OUTIL_URL = `https://www.timevo.io${COMMISSIONS_PATH}`;
const LIMITES = { envoisParIp: 10, envoisParEmail: 3 };

export type EnvoiValeurs = { email: string; logements: string; consent: boolean };
export type EnvoiChamp = "email" | "logements" | "consent" | "saisie" | "envoi" | "limite" | "indisponible";
export type EnvoiState =
  | { status: "idle" }
  | { status: "erreur"; champ: EnvoiChamp; valeurs: EnvoiValeurs }
  | { status: "ok"; email: string };

// Un seul magasin mémoire par processus : les compteurs survivent entre deux envois.
const memoire = magasinMemoire();
const magasin = () => (redisConfigure() ? magasinRedis() : memoire);

async function ipVisiteur(): Promise<string> {
  const h = await headers();
  return (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "inconnue";
}

const journal = (quoi: string, err: unknown) => console.error(`[commissions] ${quoi} :`, err instanceof Error ? err.message : err);

export async function envoyerDetail(_prev: EnvoiState, formData: FormData): Promise<EnvoiState> {
  const email = clean(formData.get("email"), 200).toLowerCase();
  const logements = clean(formData.get("logements"), 40);
  const consent = formData.get("consent") === "on";
  const valeurs = { email, logements, consent };
  const erreur = (champ: EnvoiChamp): EnvoiState => ({ status: "erreur", champ, valeurs });

  // Champ piège : invisible pour un humain, rempli par les robots.
  if (clean(formData.get("site"), 200)) return { status: "ok", email };

  if (!EMAIL_RE.test(email)) return erreur("email");
  if (!(LOGEMENTS_OPTIONS as readonly string[]).includes(logements)) return erreur("logements");
  if (!consent) return erreur("consent");

  const saisie = lireSaisie(Object.fromEntries(
    ["revenus", "partAirbnb", "partBooking", "tauxAirbnb", "tauxBooking", "tauxPaiement", "tvaNonRecuperee", "directVise"]
      .map(champ => [champ, clean(formData.get(champ), 40)]),
  ));
  if ("erreur" in saisie) return erreur("saisie");

  const boite = boiteEnvoi();
  if (!boite) {
    console.error("[commissions] SMTP_USER / SMTP_PASSWORD absents : détail non envoyé, contact non transmis.");
    return erreur("indisponible");
  }

  const cleIp = `commissions:ip:${await ipVisiteur()}`;
  const cleEmail = `commissions:email:${createHash("sha256").update(email).digest("hex")}`;
  const m = magasin();
  try {
    if (!(await autoriser(m, cleIp, LIMITES.envoisParIp))) return erreur("limite");
    if (!(await autoriser(m, cleEmail, LIMITES.envoisParEmail))) {
      await rendre(m, cleIp);
      return erreur("limite");
    }
  } catch (err) {
    journal("compteurs", err);
    return erreur("envoi");
  }

  const mail = courrielCommissions(saisie, OUTIL_URL);
  try {
    await boite.transport.sendMail({ from: `"Timevo" <${boite.user}>`, to: email, ...mail });
  } catch (err) {
    journal("envoi au visiteur", err);
    // L'envoi n'a pas eu lieu : on rend les deux usages comptés.
    await Promise.all([rendre(m, cleIp), rendre(m, cleEmail)]).catch(e => journal("compteurs", e));
    return erreur("envoi");
  }

  const r = calculer(saisie);
  const when = new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" });
  try {
    await boite.transport.sendMail({
      from: `"Site Timevo" <${boite.user}>`,
      to: boite.leadTo,
      replyTo: email,
      subject: `Calculateur de commissions : ${email}`,
      text: [
        "Nouveau calcul de commissions Airbnb / Booking envoyé par email.",
        "",
        `Email : ${email}`,
        `Logements loués ou gérés : ${logements}`,
        `Date : ${when}`,
        "Consentement au recontact : oui",
        "",
        `Revenus sur un an : ${euros(saisie.revenus)}`,
        `Airbnb : ${pourcent(saisie.partAirbnb)} des revenus à ${pourcent(saisie.tauxAirbnb)}`,
        `Booking : ${pourcent(saisie.partBooking)} des revenus à ${pourcent(saisie.tauxBooking)}`,
        `En direct : ${pourcent(r.partDirecte)} des revenus, paiement à ${pourcent(saisie.tauxPaiement)}`,
        `TVA non récupérée : ${saisie.tvaNonRecuperee ? "oui" : "non"}`,
        `Commissions et frais : ${euros(r.total)} par an (${pourcent(r.partDesRevenus)} des revenus)`,
        "",
        "Répondre à ce mail écrit directement au prospect.",
      ].join("\n"),
    });
  } catch (err) {
    // Le visiteur a reçu son détail : seul le contact n'est pas transmis.
    journal("transmission du contact", err);
  }

  return { status: "ok", email };
}
