import type { CaseInput, Paper, PaperFields } from "@/lib/types";

const blank: PaperFields = {
  name: null,
  fatherName: null,
  dateOfBirth: null,
  dateOfDeath: null,
  pan: null,
  accountNumber: null,
  uan: null,
  bankName: null,
  nominee: null,
};

/**
 * Fictional. The PAN has X as its fourth letter, which is not a holder type in
 * use, and the bank does not exist. Never replace these with real details.
 */
export const raoPapers: Paper[] = [
  {
    kind: "pan",
    fields: {
      ...blank,
      name: "Rajesh Kumar Rao",
      fatherName: "Venkatesh Rao",
      dateOfBirth: "1964-03-12",
      pan: "ZZZXR0000Z",
    },
    unclear: [],
  },
  {
    kind: "passbook",
    fields: {
      ...blank,
      name: "R. K. Rao",
      accountNumber: "000000004821",
      bankName: "Namuna Bank (fictional)",
      nominee: "Sunita Rao",
    },
    unclear: [],
  },
  {
    kind: "pf",
    fields: {
      ...blank,
      name: "Rajesh K Rao",
      fatherName: "Venkatesh Rao",
      dateOfBirth: "1964-03-12",
      pan: "ZZZXR0000Z",
      accountNumber: "000000004821",
      uan: "000000007719",
    },
    unclear: [],
  },
  {
    kind: "death_certificate",
    fields: {
      ...blank,
      name: "Rajash Kumar Rao",
      fatherName: "Venkatesh Rao",
      dateOfDeath: "2026-10-04",
    },
    unclear: [],
  },
];

export const raoCase: CaseInput = {
  papers: raoPapers,
  answers: {},
  bankHasNominee: true,
};
