/**
 * Regénère les captures d'écran de la page Réalisations.
 *
 * Playwright n'est pas une dépendance du projet (les captures sont commitées
 * dans public/realisations/). Pour rejouer le script :
 *   npm i -D playwright && npx playwright install chromium
 *   node scripts/capture-realisations.mjs
 *
 * Pour ne refaire qu'une capture, passer son slug :
 *   node scripts/capture-realisations.mjs deus-ex-machina
 *
 * Les URLs doivent rester alignées sur lib/realisations.ts.
 */
import { chromium } from "playwright";
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";

const OUT_DIR = path.join(process.cwd(), "public", "realisations");

const SITES = [
  ["mon-espace-piscine", "https://www.monespacepiscine.fr/"],
  ["yannick-hulin", "https://yannickhulin.fr/"],
  ["agence-laverne", "https://www.agencelavernepaysagistes.fr/"],
  ["agence-traduction-juridique", "https://www.agence-traduction-juridique.fr/"],
  ["deus-ex-machina", "https://deusexmachina-theatre.fr/"],
];

const only = process.argv.slice(2);
const unknown = only.filter(slug => !SITES.some(([known]) => known === slug));
if (unknown.length) {
  console.error(`Slug inconnu : ${unknown.join(", ")}`);
  process.exit(1);
}
const sites = only.length ? SITES.filter(([slug]) => only.includes(slug)) : SITES;

const COOKIE_BUTTONS = [
  "#tarteaucitronPersonalize2",
  "#didomi-notice-agree-button",
  "button:has-text('Tout accepter')",
  "button:has-text('Accepter')",
];

await mkdir(OUT_DIR, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 0.62, // → 794 × 496, la taille d'affichage des cartes
});

for (const [slug, url] of sites) {
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
  } catch {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
  }
  await page.waitForTimeout(2500);

  for (const selector of COOKIE_BUTTONS) {
    try {
      await page.locator(selector).first().click({ timeout: 1200 });
      await page.waitForTimeout(600);
    } catch {
      // bannière absente : on continue
    }
  }

  // Vidéo en lecture automatique : on l'arrête à 1 s, sinon l'image change à chaque capture.
  await page.evaluate(async () => {
    for (const video of document.querySelectorAll("video")) {
      video.pause();
      video.currentTime = 1;
      await new Promise(resolve => { video.onseeked = resolve; setTimeout(resolve, 1500); });
    }
  });
  await page.waitForTimeout(400);

  const file = path.join(OUT_DIR, `${slug}.jpg`);
  await page.screenshot({ path: file, type: "jpeg", quality: 74 });
  const { size } = await stat(file);
  console.log(`${slug}  ${(size / 1024).toFixed(0)} Ko`);
  await page.close();
}

await browser.close();
