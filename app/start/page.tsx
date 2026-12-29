import type { Metadata } from "next";
import { OwnPapers } from "@/components/OwnPapers";

export const metadata: Metadata = {
  title: "Use your own papers",
  description: "Add photos or type the details. They are read on your own phone or computer, and never sent to us.",
  alternates: { canonical: "/start" },
};

export default function StartPage() {
  return <OwnPapers />;
}
