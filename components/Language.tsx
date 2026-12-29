"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, type ReactNode } from "react";
import { pathIn, translator, withoutLang, type Lang } from "@/lib/i18n/translate";

const Current = createContext<Lang>("en");

export function Language({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <Current value={lang}>{children}</Current>;
}

export const useLang = () => useContext(Current);
export const useT = () => translator(useLang());

/** A plain link, because the whole page changes language, including the parts that stay between pages. */
export function LanguageLink() {
  const other = useLang() === "hi" ? "en" : "hi";
  return (
    <a className="language" href={pathIn(other, withoutLang(usePathname()))} lang={other} hrefLang={other}>
      {other === "hi" ? "हिन्दी" : "English"}
    </a>
  );
}

/** The one thing to do here. It is not shown on the page it leads to. */
export function StartLink() {
  const lang = useLang();
  const t = useT();
  if (withoutLang(usePathname()) === "/start") return null;
  return (
    <Link href={pathIn(lang, "/start")} className="button small">
      {t("Your papers")}
    </Link>
  );
}
