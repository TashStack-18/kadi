"use client";

import { useT } from "@/components/Language";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const t = useT();
  return (
    <main id="main">
      <h1>{t("Something went wrong on this page.")}</h1>
      <p>{t("It is not your fault. Your details were not sent anywhere. You may need to add them again.")}</p>
      <button type="button" className="button" onClick={reset}>
        {t("Try again")}
      </button>
    </main>
  );
}
