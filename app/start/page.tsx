import type { Metadata } from "next";
import { PaperPhotos } from "@/components/PaperPhotos";

export const metadata: Metadata = { title: "Use your own papers | Kadi" };

export default function StartPage() {
  return (
    <main>
      <PaperPhotos />
    </main>
  );
}
