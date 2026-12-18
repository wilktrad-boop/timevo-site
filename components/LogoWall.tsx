import { getTranslations } from "next-intl/server";
import { CLIENTS } from "@/lib/clients";

/**
 * Rangée des logos clients, sous le bandeau de chiffres de l'accueil.
 *
 * Les logos sont posés, sans défilement : un bandeau qui tourne suggère une
 * longue liste, et la liste est celle de `lib/clients.ts`, pas davantage.
 */
export default async function LogoWall() {
  const t = await getTranslations("logowall");

  return (
    <section aria-label={t("label")} style={{ padding: "0 28px 72px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{
          textAlign: "center", marginBottom: 28,
          fontFamily: "var(--font-mono)", fontSize: 11,
          color: "var(--dim)", letterSpacing: "0.12em", textTransform: "uppercase",
        }}>
          {t("label")}
        </div>
        <ul className="logo-wall" style={{
          listStyle: "none", margin: 0, padding: 0,
          display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center",
          gap: "28px 72px",
        }}>
          {CLIENTS.map(client => (
            <li key={client.slug} style={{ display: "flex", alignItems: "center", lineHeight: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- logo statique, pas de gain à l'optimiser */}
              <img
                src={client.logo}
                alt={client.name}
                width={Math.round(client.displayHeight * client.width / client.height)}
                height={client.displayHeight}
                loading="lazy"
                decoding="async"
                style={{ display: "block", opacity: 0.78 }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
