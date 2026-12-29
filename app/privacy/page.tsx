import type { Metadata } from "next";
import { ISSUES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy and security",
  description: "Your papers stay on your own phone or computer. What Kadi does, and what it cannot protect you from.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main id="main" className="prose">
      <h1>Your papers stay with you.</h1>
      <p>
        Kadi reads your photos, compares the names and makes the draft affidavit on your own phone or computer. No
        photo, name or number is sent to us or to anyone else.
      </p>

      <h2>What we do not have</h2>
      <ul>
        <li>No account, login or database. We could not look up your papers if we tried.</li>
        <li>No adverts, trackers or cookies.</li>
        <li>No AI service. A free text reader runs inside your browser.</li>
      </ul>

      <h2>What does happen</h2>
      <ul>
        <li>
          Vercel hosts this website. Like any host, it can see your internet address and which page you opened, but not
          your papers.
        </li>
        <li>
          Your browser keeps a copy of the text reader so it starts faster next time. It holds English letter shapes,
          not your papers.
        </li>
        <li>Your photos and details are gone from this page when you close or reload it.</li>
        <li>If you download the draft affidavit, that file is yours to look after. It has names in it.</li>
      </ul>

      <h2>How the site is protected</h2>
      <ul>
        <li>The connection is encrypted.</li>
        <li>The page can only talk to this website, so a bad script could not send your papers elsewhere.</li>
        <li>Other websites cannot show Kadi inside their own page to trick you.</li>
        <li>Account and PAN numbers are masked on the result, and you can black out an Aadhaar number first.</li>
      </ul>

      <h2>What we cannot protect</h2>
      <p>
        On a shared or cyber cafe computer, delete the photos and the affidavit when you finish, and close the browser.
        We cannot protect a phone or computer that already has a virus.
      </p>

      <h2>Stay safe from fraud</h2>
      <p>
        Kadi never calls you, and never asks for an Aadhaar number, an OTP, a password or money. If someone does so in
        our name, do not reply.
      </p>

      <h2>Found a problem?</h2>
      <p>
        <a href={ISSUES}>Tell us on GitHub</a>. The page is public, so never include a real name, number or photo.
      </p>
    </main>
  );
}
