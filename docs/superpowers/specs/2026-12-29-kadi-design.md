# Kadi: design

29 Dec 2026. Built from the team's Round 1 deck and handoff. Deadline on Unstop: **30 Dec 2026, 11:59 PM IST** (the rulebook said 29 Dec; ask the organisers).

## Why
When someone dies, their name is often spelt differently across papers, and the family's claim can stall. Kadi takes the papers and shows what differs, which claim it can hold up, what to correct first, at which office and with what proof. Finding money and flagging mismatches already exist. Our difference is the **proof chain**: linking the family's own papers by shared numbers to show the spellings are one person.

## Who it is for
A widow, widower or adult child, on a phone, possibly grieving and unfamiliar with the money. Short sentences, one decision per screen, no jargon, nothing alarming.

## What the judges must see
A live link that opens without login. One tap on **Try the Rao family's papers** gives the full result, with no API key and no upload.

## The path through the site
1. **Start:** what Kadi does, then "Try the Rao family's papers" or "Use our own papers".
2. **Consent and upload:** says an AI service reads the photos. The family blacks out any Aadhaar number in the browser and sees a preview. Only the blacked-out copy is sent.
3. **Check what we read:** every field is editable, and unclear ones are marked.
4. **Questions:** for any name we are unsure about, show both spellings and the reason. Answers: same person, someone else, not sure.
5. **Result:** the proof chain, the differences and the fixes in order, each with its source. Download the draft affidavit.

## Approaches considered
| Approach | Trade-off |
|---|---|
| Ask the AI for the whole answer | Quick, but cannot be explained or tested. Rejected. |
| **AI reads; plain code matches, links and decides** | More code, but testable and every step has a source. **Chosen** (it is in the deck). |
| Typed form only, no AI | Safest, but loses the photo reading. Kept as the fallback on the "check what we read" screen. |

## How decisions are made
The PAN card is the reference paper. If there is no PAN card, use the PF record, then the passbook. The death certificate is never the reference.

**Name verdicts:** `same`, `initials`, `added_word` (Devi, Kumar), `spelling_variant` (a known pair such as Laxmi and Lakshmi), `unsure`, `different`. "Rajash" and "Rajesh" must give `unsure`.

**Chain links**
| Link | Strength | Needs |
|---|---|---|
| Passbook and PF record | strong | same account number |
| PF record and PAN card | strong | same PAN |
| PAN card and death certificate | weak | same father's name |
| Either paper missing, or no shared detail | unproven | |
| Both papers have the detail and it differs | conflict | |

**What happens to each paper**
| Case | Result |
|---|---|
| `same` | No difference, no fix |
| `initials`, `added_word` or `spelling_variant`, joined to the reference by strong links | Fix is given |
| The same verdicts without a strong path | Ask the family |
| `unsure` | Always ask the family |
| `different`, with a strong path | Ask the family |
| `different`, without one | Excluded, and "same person" does not override it |
| Any `conflict` link on the paper | Stays a question whatever the family answers; suggest getting advice |

Answers: "same person" gives the fix, "someone else" excludes the paper, "not sure" keeps the question open. **A wrong "same person" is the costly mistake**, so when in doubt the code asks.

**Fix order:** death certificate, PF record, passbook, then file the claims. Correcting before filing is our advice, not a legal rule, so the site must say: start the correction first where you can, but do not miss a deadline or delay urgent money.

## Rules
Every rule is in `lib/rules/rules.ts` with its source, link, date checked and level: `official`, `secondary` or `unconfirmed`. The screen shows the level. Scope: bank deposits and EPF, and Karnataka only for death certificates. Research notes are in `docs/research/`.

## Privacy
- No Aadhaar collected or stored, no OTPs, no money, no accounts, no database.
- Photos are held in memory for one request and never written to disk or logs. Our AI provider may keep them for a time under its own policy, so the consent screen must not promise that every copy is deleted.
- PAN, account and UAN numbers show only the last four characters on screen, except in the form where the family checks or types them.
- Judges and testers use the fictional papers, not real ones.

## Not in this version
Hindi, automatic Aadhaar blackout, insurance, other states, government databases, filled claim forms.

## Limits shown on the site
Steps vary by state and institution. We flag a likely problem and cannot promise approval. Disputes need a lawyer. This is guidance, not legal advice.

## Claims we must not make
Not "nobody has built this": say "we did not see it in what we read". No affected family was interviewed. The large figures in the deck do not count name-mismatch cases.
