import Link from "next/link";
import { language } from "@/lib/i18n/server";
import { pathIn } from "@/lib/i18n/translate";

export const generateMetadata = async () => ({ title: (await language()).t("Page not found") });

export default async function NotFound() {
  const { lang, t } = await language();
  return (
    <main id="main">
      <h1>{t("This page is not here.")}</h1>
      <p>{t("The link may be old or mistyped. Kadi never saves your papers, so none of them are at risk.")}</p>
      <div className="actions">
        <Link href={pathIn(lang, "/")} className="button">
          {t("Go to the start")}
        </Link>
        <Link href={pathIn(lang, "/start")} className="button secondary">
          {t("Use our own papers")}
        </Link>
      </div>
    </main>
  );
}
