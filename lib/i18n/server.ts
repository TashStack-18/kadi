import type { Metadata } from "next";
import { headers } from "next/headers";
import { pathIn, translator, type Lang } from "./translate";

/** proxy.ts sets this from the address: /hi is Hindi. */
export async function language(): Promise<{ lang: Lang; t: ReturnType<typeof translator> }> {
  const lang: Lang = (await headers()).get("x-lang") === "hi" ? "hi" : "en";
  return { lang, t: translator(lang) };
}

/** Title, description and links to the same page in the other language. */
export async function pageMetadata(path: string, title?: string, description?: string): Promise<Metadata> {
  const { lang, t } = await language();
  return {
    ...(title && { title: t(title) }),
    ...(description && { description: t(description) }),
    alternates: { canonical: pathIn(lang, path), languages: { en: path, hi: pathIn("hi", path) } },
  };
}
