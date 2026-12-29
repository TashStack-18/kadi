import { Hinglish } from "@/components/Hinglish";
import { language, pageMetadata } from "@/lib/i18n/server";
import { ISSUES } from "@/lib/site";

export const generateMetadata = () =>
  pageMetadata(
    "/privacy",
    "Privacy and security",
    "Your papers stay on your own phone or computer. What Kadi does, and what it cannot protect you from.",
  );

export default async function PrivacyPage() {
  const { t } = await language();
  return (
    <main id="main" className="prose">
      <h1>
        <Hinglish>{t("Your *kaagaz* stay with you.")}</Hinglish>
      </h1>
      <p>
        {t(
          "Kadi reads your photos, compares the names and makes the draft affidavit on your own phone or computer. No photo, name or number is sent to us or to anyone else.",
        )}
      </p>

      <h2>{t("What we do not have")}</h2>
      <ul>
        <li>{t("No account, login or database. We could not look up your papers if we tried.")}</li>
        <li>{t("No adverts, trackers or cookies.")}</li>
        <li>{t("No AI service. A free text reader runs inside your browser.")}</li>
      </ul>

      <h2>{t("What does happen")}</h2>
      <ul>
        <li>
          {t(
            "Vercel hosts this website. Like any host, it can see your internet address and which page you opened, but not your papers.",
          )}
        </li>
        <li>
          {t(
            "Your browser keeps a copy of the text reader so it starts faster next time. It holds English letter shapes, not your papers.",
          )}
        </li>
        <li>{t("Your photos and details are gone from this page when you close or reload it.")}</li>
        <li>{t("If you download the draft affidavit, that file is yours to look after. It has names in it.")}</li>
      </ul>

      <h2>{t("How the site is protected")}</h2>
      <ul>
        <li>{t("The connection is encrypted.")}</li>
        <li>{t("The page can only talk to this website, so a bad script could not send your papers elsewhere.")}</li>
        <li>{t("Other websites cannot show Kadi inside their own page to trick you.")}</li>
        <li>{t("Account and PAN numbers are masked on the result, and you can black out an Aadhaar number first.")}</li>
      </ul>

      <h2>{t("What we cannot protect")}</h2>
      <p>
        {t(
          "On a shared or cyber cafe computer, delete the photos and the affidavit when you finish, and close the browser. We cannot protect a phone or computer that already has a virus.",
        )}
      </p>

      <h2>{t("Stay safe from fraud")}</h2>
      <p>
        {t(
          "Kadi never calls you, and never asks for an Aadhaar number, an OTP, a password or money. If someone does so in our name, do not reply.",
        )}
      </p>

      <h2>{t("Found a problem?")}</h2>
      <p>
        <a href={ISSUES}>{t("Tell us on GitHub.")}</a>{" "}
        {t("The page is public, so never include a real name, number or photo.")}
      </p>
    </main>
  );
}
