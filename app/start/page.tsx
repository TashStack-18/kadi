import type { Metadata } from "next";
import { OwnPapers } from "@/components/OwnPapers";

export const metadata: Metadata = { title: "Use your own papers | Kadi" };

export default function StartPage() {
  return <OwnPapers />;
}
