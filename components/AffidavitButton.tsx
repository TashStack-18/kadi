"use client";

import { useState } from "react";
import type { CaseInput } from "@/lib/types";
import styles from "./flow.module.css";

export function AffidavitButton({ input }: { input: CaseInput }) {
  const [state, setState] = useState<"ready" | "busy" | "failed">("ready");

  const download = async () => {
    setState("busy");
    try {
      const response = await fetch("/api/affidavit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      if (!response.ok) throw new Error();
      const url = URL.createObjectURL(await response.blob());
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
        {state === "busy" ? "Preparing the draft" : "Download the draft affidavit"}
      </button>
      {state === "failed" && (
        <p role="alert" className={styles.alert}>
          We could not prepare the draft. Check your connection and try again.
        </p>
      )}
    </>
  );
}
