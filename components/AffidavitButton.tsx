"use client";

import { useState } from "react";
import type { CaseInput, CaseResult } from "@/lib/types";
import { useLang, useT } from "./Language";
import styles from "./flow.module.css";

export function AffidavitButton({ input, result }: { input: CaseInput; result: CaseResult }) {
  const lang = useLang();
  const t = useT();
  const [state, setState] = useState<"ready" | "busy" | "failed">("ready");

  const download = async () => {
    setState("busy");
    try {
      // Made here, so the details never leave this device.
      const { affidavitPdf } = await import("@/lib/pdf/affidavit");
      const pdf = await affidavitPdf(input, result);
      const url = URL.createObjectURL(new Blob([pdf as Uint8Array<ArrayBuffer>], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "kadi-draft-affidavit.pdf";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setState("ready");
    } catch {
      setState("failed");
    }
  };

  return (
    <>
      <button type="button" className="button" disabled={state === "busy"} onClick={download}>
        {state === "busy" ? t("Preparing the draft") : t("Download the draft affidavit")}
      </button>
      {lang === "hi" && <p className={styles.alert}>{t("The draft is in English.")}</p>}
      {state === "failed" && (
        <p role="alert" className={styles.alert}>
          {t("We could not prepare the draft. Reload the page and try again.")}
        </p>
      )}
    </>
  );
}
