import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import ClassementPage, { classementMetadata } from "@/components/ClassementPage";
import { CLASSEMENT_MONTPELLIER } from "@/lib/classements";

// Page française uniquement : /en/... renvoie 404.
export function generateStaticParams() {
  return [{ locale: "fr" }];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return locale === "fr" ? classementMetadata(CLASSEMENT_MONTPELLIER) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();
  setRequestLocale(locale);
  return <ClassementPage classement={CLASSEMENT_MONTPELLIER} />;
}
