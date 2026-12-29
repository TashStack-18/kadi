import { CaseView } from "@/components/CaseView";
import { language, pageMetadata } from "@/lib/i18n/server";
import { raoCase } from "@/lib/sample/rao";

export const generateMetadata = () =>
  pageMetadata(
    "/sample",
    "The Rao family’s papers",
    "Walk through a made-up family’s papers: what differs, what still links them, and what to fix first.",
  );

export default async function SamplePage() {
  const { t } = await language();
  return (
    <main id="main" className="wide">
      <CaseView input={raoCase} note={t("This is an example. The Rao family and their papers are fictional.")} />
    </main>
  );
}
