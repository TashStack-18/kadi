import { OwnPapers } from "@/components/OwnPapers";
import { pageMetadata } from "@/lib/i18n/server";

export const generateMetadata = () =>
  pageMetadata(
    "/start",
    "Use your own papers",
    "Add photos or type the details. They are read on your own phone or computer, and never sent to us.",
  );

export default function StartPage() {
  return <OwnPapers />;
}
