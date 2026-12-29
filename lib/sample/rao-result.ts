import type { CaseInput, CaseResult } from "@/lib/types";
import { raoCase } from "./rao";

/** The Rao case after the family says "Rajash" is the same person. */
export const raoAnsweredCase: CaseInput = {
  ...raoCase,
  answers: { death_certificate: "same_person" },
};

/**
 * What analyseCase(raoAnsweredCase) must return. Screens are built against this
 * until the real function lands. Scores and reasons are examples; tests ignore them.
 */
export const raoResult: CaseResult = {
  reference: "pan",
  differences: [
    {
      paper: "death_certificate",
      reference: "pan",
      match: {
        a: "Rajash Kumar Rao",
        b: "Rajesh Kumar Rao",
        verdict: "unsure",
        score: 0.9,
        reason: "'Rajash' and 'Rajesh' differ by one letter. That could be a typing mistake or another person.",
      },
      holdsUp: ["bank", "epf"],
    },
    {
      paper: "pf",
      reference: "pan",
      match: {
        a: "Rajesh K Rao",
        b: "Rajesh Kumar Rao",
        verdict: "initials",
        score: 0.95,
        reason: "'K' can stand for 'Kumar'. The other words match.",
      },
      holdsUp: ["epf"],
    },
    {
      paper: "passbook",
      reference: "pan",
      match: {
        a: "R. K. Rao",
        b: "Rajesh Kumar Rao",
        verdict: "initials",
        score: 0.9,
        reason: "'R' can stand for 'Rajesh' and 'K' for 'Kumar'. The other word matches.",
      },
      holdsUp: ["bank"],
    },
  ],
  chain: [
    { from: "passbook", to: "pf", strength: "strong", basis: "Same account number (ending 4821)" },
    { from: "pf", to: "pan", strength: "strong", basis: "Same PAN (ending 000Z)" },
    { from: "pan", to: "death_certificate", strength: "weak", basis: "Same father's name (Venkatesh Rao)" },
  ],
  questions: [],
  excluded: [],
  fixes: [
    {
      order: 1,
      paper: "death_certificate",
      title: "Correct the name on the death certificate",
      office: "The Registrar of Births and Deaths where the death was registered",
      proof: [
        "The death certificate",
        "The PAN card",
        "Proof of how you are related",
        "A declaration by two people who know the facts, in case it is asked for",
      ],
      holdsUp: ["bank", "epf"],
      ruleIds: ["death-correct", "death-declaration-karnataka"],
    },
    {
      order: 2,
      paper: "pf",
      title: "Correct the name on the PF record",
      office: "The last employer, or the EPFO office if the employer has closed",
      proof: ["A signed paper Joint Declaration", "The PAN card", "The corrected death certificate"],
      holdsUp: ["epf"],
      ruleIds: ["epf-joint-declaration", "epf-joint-declaration-papers"],
    },
    {
      order: 3,
      paper: "passbook",
      title: "Show the bank that the names are one person",
      office: "The bank branch",
      proof: ["The proof chain", "The affidavit, once checked and signed", "The PAN card"],
      holdsUp: ["bank"],
      ruleIds: ["same-person-affidavit"],
    },
    {
      order: 4,
      paper: null,
      title: "File the claims",
      office: "The bank branch and the EPFO office",
      proof: ["The corrected death certificate", "The claim forms", "The claimant's identity and address proof"],
      holdsUp: ["bank", "epf"],
      ruleIds: ["bank-nominee", "bank-time", "epf-form", "epf-time", "epf-insurance"],
    },
  ],
};
