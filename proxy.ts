import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const handleI18n = createMiddleware(routing);

const prefixeDeLangue = new RegExp(`^/(${routing.locales.join("|")})(/|$)`);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Une page sans préfixe de langue (/solutions, /ressources/...) part en
  // redirection PERMANENTE vers sa version française. next-intl répond 307
  // (temporaire) : Google gardait alors l'ancienne URL comme canonique.
  // La racine « / » reste à next-intl : sa redirection selon la langue du
  // navigateur est volontairement temporaire.
  if (pathname !== "/" && !prefixeDeLangue.test(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${routing.defaultLocale}${pathname}`;
    return NextResponse.redirect(url, 308);
  }

  return handleI18n(request);
}

export const config = {
  matcher: ["/((?!_next|_vercel|.*\\..*).*)"],
};
