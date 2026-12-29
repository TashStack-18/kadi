import type { Rule } from "@/lib/types";

const RBI =
  "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13140";
const RBI_NAME = "RBI Responsible Business Conduct Directions 2025, commercial banks";
const JD =
  "https://pmvbry-cdn.epfindia.gov.in/wp-content/uploads/2025/09/SimplificationOfJointDeclarationProcess_WSUCircular-10.pdf";
const EPF_2026 = "https://egazette.gov.in/WriteReadData/2026/273957.pdf";
const EDLI_2026 = "https://egazette.gov.in/WriteReadData/2026/273942.pdf";
const RULE_11 = "https://www.livelaw.in/pdf_upload/death-certificate-505863.pdf";
const checkedOn = "2026-12-29";

/** Every legal or official statement shown on the site comes from here. Notes: docs/research/ */
export const rules: Rule[] = [
  {
    id: "death-correct",
    topic: "death_certificate",
    text: "The Registrar can correct a wrong entry in the death register if there is proof. The old entry stays, with the correction noted beside it.",
    caution: "Your new certificate may show both spellings. Keep the old one and all the correction papers.",
    source: "Registration of Births and Deaths Act 1969, section 15",
    url: "https://indiankanoon.org/doc/1636244/",
    level: "secondary",
    checkedOn,
  },
  {
    id: "death-declaration-karnataka",
    topic: "death_certificate",
    text: "In Karnataka, for a mistake of substance, two trustworthy people who know the facts must sign a declaration. For a simple writing mistake, the rule does not ask for this.",
    caution: "The Registrar decides which kind of mistake it is, so it helps to have the declaration ready. The rules were amended in 2024. We could not find that text, so ask the Registrar if this has changed.",
    source: "Karnataka Registration of Births and Deaths Rules 1999, Rule 11, as quoted by the Karnataka High Court in 2023",
    url: RULE_11,
    level: "secondary",
    checkedOn,
  },
  {
    id: "epf-joint-declaration",
    topic: "epf",
    text: "When a PF member has died, one eligible claimant can sign a paper Joint Declaration to correct the name. It does not have to match Aadhaar.",
    caution: "This circular is older than the June 2026 PF scheme. We found nothing that replaces it, but we could not confirm it still applies. Ask the EPFO office before you file.",
    source: "EPFO circular, 16 January 2025, paragraph 1(f)",
    url: JD,
    level: "official",
    checkedOn,
  },
  {
    id: "epf-joint-declaration-papers",
    topic: "epf",
    text: "Give at least two supporting papers from EPFO's list. The employer certifies the form. If the employer has closed, an authorised person attests it and it goes to the EPFO office.",
    caution: "For a change of full name or first name, the list also mentions a Gazette notice. It does not say if writing out an initial counts. Ask the EPFO office before you file.",
    source: "EPFO circular, 16 January 2025, paragraphs 1(c) to 1(e) and Annexure II",
    url: JD,
    level: "official",
    checkedOn,
  },
  {
    id: "epf-form",
    topic: "epf",
    text: "Ask the EPFO office which death claim form to use now.",
    caution: "PF schemes changed in June 2026, and we could not confirm the current form. Older guides name one combined death claim form, or Forms 20, 10D and 5IF.",
    source: "EPFO circulars page",
    url: "https://www.epfo.gov.in/circulars/",
    level: "unconfirmed",
    checkedOn,
  },
  {
    id: "epf-time",
    topic: "epf",
    text: "EPFO must pay a complete claim within 20 days of receiving it.",
    caution: "The 20 days count from when EPFO gets the claim, not the employer, and only if nothing is missing. If something is missing, EPFO must tell you within 20 days.",
    source: "Employees' Provident Funds Scheme 2026, paragraphs 54(7) and 54(8)",
    url: EPF_2026,
    level: "official",
    checkedOn,
  },
  {
    id: "epf-insurance",
    topic: "epf",
    text: "PF death insurance pays between Rs 2.5 lakh and Rs 7 lakh if the person was employed for the full 12 months before the month they died. With less service, a smaller amount may be due.",
    caution: "The death must have happened while in service. A gap of up to 60 days between jobs does not count against you. For deaths before the June 2026 scheme began, the older rules apply.",
    source: "Employees' Deposit Linked Insurance Scheme 2026, paragraphs 21 and 26",
    url: EDLI_2026,
    level: "official",
    checkedOn,
  },
  {
    id: "bank-nominee",
    topic: "bank",
    text: "If the account has a nominee, the bank needs the claim form, the death certificate, and the nominee's identity and address proof. It must not insist on a succession certificate or a bond.",
    caution: "This does not apply if a court order stops the payment. The nominee receives the money on behalf of the legal heirs.",
    source: `${RBI_NAME}, paragraphs 284 to 286`,
    url: RBI,
    level: "official",
    checkedOn,
  },
  {
    id: "bank-no-nominee",
    topic: "bank",
    text: "With no nominee, a simpler route applies below Rs 15 lakh, or Rs 5 lakh at an urban co-operative bank. The bank needs the claim form, death certificate, claimants' identity and address proof, an indemnity bond, a no-objection from heirs who are not claiming, and either a legal heir certificate or a declaration by an independent person.",
    caution: "Your bank may set a higher limit, so ask. This route is not for cases with a will, a dispute or a court order.",
    source: `${RBI_NAME}, paragraphs 283 and 287 to 289. Rs 5 lakh: RBI's matching directions for urban co-operative banks, paragraph 213`,
    url: RBI,
    level: "official",
    checkedOn,
  },
  {
    id: "bank-time",
    topic: "bank",
    text: "The bank must settle a deposit claim within 15 calendar days of getting every paper it needs. Any branch must accept the claim and give you a receipt.",
    caution: "The 15 days count from the day the bank has every paper. Ask for written confirmation, so you can prove that day. PPF and other government savings schemes are not covered.",
    source: `${RBI_NAME}, paragraphs 282 and 315 to 319`,
    url: RBI,
    level: "official",
    checkedOn,
  },
  {
    id: "same-person-affidavit",
    topic: "affidavit",
    text: "A bank may ask for an affidavit saying that the different spellings are one and the same person.",
    caution: "The RBI rules we read do not mention name differences, so ask your bank. Before you buy stamp paper, ask what wording it accepts and who should sign.",
    source: "SBI form for bonds, used here only as an example of the practice",
    url: "https://sbi.bank.in/documents/17836/23755/Bond+Transmission.pdf",
    level: "secondary",
    checkedOn,
  },
];

export function getRule(id: string): Rule {
  const rule = rules.find((r) => r.id === id);
  if (!rule) throw new Error(`Unknown rule: ${id}`);
  return rule;
}
