import { buildChain, hasStrongPath } from "@/lib/chain/build";
import { labelInSentence } from "@/lib/labels";
import { nameTokens } from "@/lib/match/normalize";
import { matchNames } from "@/lib/match/names";
import type {
  CaseInput,
  CaseResult,
  ChainLink,
  ClaimKind,
  Difference,
  FamilyAnswer,
  Fix,
  NameVerdict,
  PaperKind,
} from "@/lib/types";

/** The death certificate is never the reference (see the design doc). */
const REFERENCE_ORDER: PaperKind[] = ["pan", "pf", "passbook"];
const FIX_ORDER: PaperKind[] = ["death_certificate", "pf", "passbook", "pan"];

type Decision = "nothing" | "fix" | "ask" | "exclude";

function decide(verdict: NameVerdict, strongPath: boolean, conflict: boolean, answer: FamilyAnswer | undefined): Decision {
  if (conflict) return "ask";
  if (verdict === "same") return answer === "different_person" ? "exclude" : "nothing";
  if (verdict === "different" && !strongPath) return "exclude";
  if (answer === "different_person") return "exclude";
  if (answer === "same_person") return "fix";
  if (answer === "not_sure") return "ask";
  return strongPath && verdict !== "unsure" && verdict !== "different" ? "fix" : "ask";
}

const conflictOn = (chain: ChainLink[], kind: PaperKind) =>
  chain.some((link) => link.strength === "conflict" && (link.from === kind || link.to === kind));

type Draft = Omit<Fix, "order">;

function correction(
  paper: PaperKind,
  claims: ClaimKind[],
  reference: string,
  certificate: string,
  linked: boolean,
): Draft | null {
  switch (paper) {
    case "death_certificate":
      return {
        paper,
        title: "Correct the name on the death certificate",
        office: "The Registrar of Births and Deaths where the death was registered",
        proof: [
          "The death certificate",
          reference,
          "Proof of how you are related",
          "A declaration by two people who know the facts, in case it is asked for",
        ],
        holdsUp: claims,
        ruleIds: ["death-correct", "death-declaration-karnataka"],
      };
    case "pf":
      return {
        paper,
        title: "Correct the name on the PF record",
        office: "The last employer, or the EPFO office if the employer has closed",
        proof: ["A signed paper Joint Declaration", reference, certificate],
        holdsUp: ["epf"],
        ruleIds: ["epf-joint-declaration", "epf-joint-declaration-papers"],
      };
    case "passbook":
      return {
        paper,
        title: "Show the bank that the names are one person",
        office: "The bank branch",
        proof: [...(linked ? ["The proof chain"] : []), "The affidavit, once checked and signed", reference],
        holdsUp: ["bank"],
        ruleIds: ["same-person-affidavit"],
      };
    default:
      return null;
  }
}

function filing(claims: ClaimKind[], bankHasNominee: boolean | null, certificate: string): Draft {
  const bank = claims.includes("bank");
  const epf = claims.includes("epf");
  const nominee = bankHasNominee === null ? ["bank-nominee", "bank-no-nominee"] : [bankHasNominee ? "bank-nominee" : "bank-no-nominee"];
  return {
    paper: null,
    title: claims.length > 1 ? "File the claims" : "File the claim",
    office: bank && epf ? "The bank branch and the EPFO office" : bank ? "The bank branch" : "The EPFO office",
    proof: [
      certificate,
      claims.length > 1 ? "The claim forms" : "The claim form",
      "The claimant's identity and address proof",
    ],
    holdsUp: claims,
    ruleIds: [...(bank ? [...nominee, "bank-time"] : []), ...(epf ? ["epf-form", "epf-time", "epf-insurance"] : [])],
  };
}

export function analyseCase({ papers, answers, bankHasNominee }: CaseInput): CaseResult {
  const chain = buildChain(papers);
  const find = (kind: PaperKind) => papers.find((p) => p.kind === kind);
  const reference =
    REFERENCE_ORDER.find((kind) => nameTokens(find(kind)?.fields.name ?? "").length > 0) ?? null;
  const empty = { reference, differences: [], chain, questions: [], excluded: [], fixes: [] };
  if (!reference) return empty;

  const referenceName = find(reference)!.fields.name;
  const others = FIX_ORDER.filter((kind) => kind !== reference && find(kind)).map((kind) => {
    const match = matchNames(find(kind)!.fields.name, referenceName);
    const strongPath = hasStrongPath(chain, kind, reference);
    return { kind, match, decision: decide(match.verdict, strongPath, conflictOn(chain, kind), answers[kind]) };
  });
  const decided = (decision: Decision) => others.filter((o) => o.decision === decision).map((o) => o.kind);
  const questions = decided("ask");
  const excluded = decided("exclude");
  const toFix = decided("fix");

  const present = (kind: PaperKind) => Boolean(find(kind)) && !excluded.includes(kind);
  const claims: ClaimKind[] = [];
  if (present("passbook")) claims.push("bank");
  if (present("pf")) claims.push("epf");
  const holdsUp = (kind: PaperKind): ClaimKind[] => (kind === "passbook" ? ["bank"] : kind === "pf" ? ["epf"] : claims);

  const differences: Difference[] = others
    .filter((o) => o.match.verdict !== "same")
    .map((o) => ({ paper: o.kind, reference, match: o.match, holdsUp: holdsUp(o.kind) }));

  const referencePaper = `The ${labelInSentence(reference)}`;
  const certificate = toFix.includes("death_certificate") ? "The corrected death certificate" : "The death certificate";
  const drafts = toFix
    .map((kind) => correction(kind, claims, referencePaper, certificate, hasStrongPath(chain, kind, reference)))
    .filter((d) => d !== null);
  // Say "file" only when nothing is open and the certificate, if we have seen it, is really theirs.
  if (questions.length === 0 && claims.length > 0 && !excluded.includes("death_certificate")) {
    drafts.push(filing(claims, bankHasNominee, certificate));
  }

  return { ...empty, differences, questions, excluded, fixes: drafts.map((draft, i) => ({ order: i + 1, ...draft })) };
}
