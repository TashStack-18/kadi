"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, type ReactNode } from "react";
import { pathIn, translator, withoutLang, type Lang } from "@/lib/i18n/translate";

const Current = createContext<Lang>("en");

export function Language({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <Current value={lang}>{children}</Current>;
}

export const useLang = () => useContext(Current);
export const useT = () => translator(useLang());

/** Plain links, because the whole page changes language, including the parts that stay between pages. */
export function LanguageSwitch() {
  const lang = useLang();
  const path = withoutLang(usePathname());
  return (
    <div className="languages" role="group" aria-label="Language / भाषा">
      <a href={pathIn("en", path)} lang="en" hrefLang="en" aria-current={lang === "en" ? "true" : undefined}>
        English
      </a>
      <a href={pathIn("hi", path)} lang="hi" hrefLang="hi" aria-current={lang === "hi" ? "true" : undefined}>
        हिन्दी
      </a>
    </div>
  );
}
