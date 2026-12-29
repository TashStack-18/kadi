import type { Metadata } from "next";
import { OwnPapers } from "@/components/OwnPapers";

export const metadata: Metadata = { title: "Use your own papers | Kadi" };

/** Checked on each visit, so adding the key on Vercel turns photo reading on. */
export const dynamic = "force-dynamic";

export default function StartPage() {
  return <OwnPapers canRead={Boolean(process.env.ANTHROPIC_API_KEY)} />;
}
