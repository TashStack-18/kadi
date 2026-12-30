<div align="center">

<img src="app/icon.svg" width="72" alt="Kadi logo">

# Kadi

**Many papers. One person.**

Kadi helps a bereaved family see which name differences can hold up a claim, and what to fix first.

[![Live site](https://img.shields.io/badge/Live_site-kadi--sigma.vercel.app-a06a12)](https://kadi-sigma.vercel.app)
[![Licence: MIT](https://img.shields.io/badge/Licence-MIT-2c211c)](LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-2c211c)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-2c211c)](https://www.typescriptlang.org)

[Open Kadi](https://kadi-sigma.vercel.app) · [हिन्दी में देखें](https://kadi-sigma.vercel.app/hi) · [See an example family](https://kadi-sigma.vercel.app/sample) · [Final presentation (PDF)](docs/Claudes-Clan-Kadi-Final-Presentation.pdf) · [Report a problem](https://github.com/TashStack-18/kadi/issues)

<img src="docs/images/home.jpg" width="820" alt="The Kadi home page. A man sits by a window, and four papers above him each spell his name differently.">

</div>

## The problem

When someone dies, the family has to claim the money in their bank account and provident fund (PF). But the name is often spelt differently on each paper: `Rajesh Kumar Rao` on the PAN card, `R. K. Rao` in the passbook, `Rajash Kumar Rao` on the death certificate. One wrong letter can hold up a claim, and it is hard to know which paper to correct first, or where to go.

*Kadi* (कड़ी) is Hindi for "link".

## What it does

| Step | What happens |
|---|---|
| **1. Add** | Add photos of the papers, or type the details. The family checks every letter. |
| **2. Compare** | Kadi compares the names across the PAN card, bank passbook, PF record and death certificate. If it is not sure, it asks the family. |
| **3. Connect** | Papers that share an account number or PAN are linked, to show they belong to one person. |
| **4. Decide** | The fixes appear in order: which paper, which office and what to take, with the rule and its source. |
| **5. Download** | A draft "one and the same person" affidavit, to check with a notary or lawyer. |

The whole site works in English and Hindi.

<p align="center">
<img src="docs/images/question.jpg" width="255" alt="Kadi asks if Rajesh Kumar Rao and Rajash Kumar Rao are the same person.">
<img src="docs/images/result.jpg" width="255" alt="The result: three papers spell the name differently, start with the death certificate.">
<img src="docs/images/hindi.jpg" width="255" alt="The Kadi home page in Hindi.">
</p>

## How it works

```mermaid
flowchart LR
    A[Photos or typed details] --> B[Read on the device]
    B --> C[Family checks every letter]
    C --> D[Compare names]
    D -->|Not sure| E[Ask the family]
    E --> F[Link papers by shared numbers]
    D --> F
    F --> G[Fixes in order]
    G --> H[Draft affidavit PDF]
```

Everything in this picture runs in the family's own browser.

- **Plain code makes every decision.** Names are compared, linked and ordered by rules anyone can read. No AI service sees the papers.
- **Unsure goes to the family.** Kadi never decides on its own that two doubtful names are one person.
- **Every rule shows its source.** Each has a link, the date it was checked, and a mark if we could not confirm it. See [lib/rules/rules.ts](lib/rules/rules.ts).

**Built with** [Next.js](https://nextjs.org), [React](https://react.dev) and TypeScript, [Tesseract.js](https://github.com/naptha/tesseract.js) to read photos, [pdf-lib](https://github.com/Hopding/pdf-lib) for the affidavit and [Vitest](https://vitest.dev) for tests. Hosted on Vercel.

## Run it

Needs Node 22 or newer. There are no keys to set up.

```bash
git clone https://github.com/TashStack-18/kadi.git
cd kadi
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site on your computer |
| `npm test` | Runs the tests |
| `npm run check` | Checks types, runs the tests and builds the site |
| `npm run eval:names` | Scores the name matcher on the made-up pairs |

<details>
<summary><strong>Where things are</strong></summary>

| Folder | What is in it |
|---|---|
| `app/`, `components/` | Pages and screens |
| `lib/read/`, `lib/blackout/` | Reading photos, and covering an Aadhaar number |
| `lib/match/` | Comparing names |
| `lib/chain/`, `lib/case/` | Linking papers and ordering the fixes |
| `lib/rules/` | The rules, with sources |
| `lib/pdf/` | The draft affidavit |
| `lib/i18n/` | The Hindi text |
| `tests/` | Tests, made-up papers and name lists |
| `docs/` | Design, plan, research and test results |

</details>

## Security

These are government papers, so the safest thing is never to receive them.

- **Nothing to steal:** photos are read, names compared and the affidavit made in the browser. There is no API, account or database.
- **A strict content policy** ([proxy.ts](proxy.ts)): only scripts sent with the page may run, and the page may only talk to this site.
- **Other headers** ([next.config.ts](next.config.ts)): no framing, no type guessing, no referrer, no camera, microphone or location.
- **Masked numbers:** the result shows only the last four characters of a paper's number.
- **Dependencies:** `npm audit --omit=dev` found no known problems on 29 Dec 2026.

What this cannot protect is on the [privacy page](https://kadi-sigma.vercel.app/privacy).

## How we tested it

**Comparing names**
- 100 made-up pairs: no two different people were called the same person.
- Over 45,000 pairs of different names from Wikidata: none were joined. Most are easy pairs, so this is not an accuracy figure.
- Most real spelling variants go to the family as a question. That is on purpose: a wrong "same person" is the costly mistake.

Claude wrote the labels for the 100 pairs, and a person has not checked them yet. See the [results and limits](docs/matcher-results.md).

**Reading photos**
- 12 made-up papers (7 English or bilingual, 5 Hindi), tilted and blurred by computer. Doubtful boxes are marked for the family to check.

## Limits

- Kadi gives guidance, not legal advice, and cannot promise that a claim will be approved.
- It covers bank and PF claims. Death certificate steps are for Karnataka only.
- Photo reading has not been tested on real papers or handwriting. Hindi tables and dark photos are the hardest, and those boxes are often left blank to fill in.
- A Hindi name and an English one are not compared. The family is asked if they are the same person.
- We have not yet tested Kadi with an affected family.

## Team

Built by **Claude's Clan** for CodeSolstice 2026, theme "Worst Day Ever".

- **Tashvi Adhlakha** ([@TashStack-18](https://github.com/TashStack-18))
- **Bhavesh Lakhmani** ([@bhaveshlakhmani25-ui](https://github.com/bhaveshlakhmani25-ui))

We used Claude Code (Anthropic) to help research, plan and write this project. See the [AI disclosure and contributions](docs/AI-DISCLOSURE.md). To work on Kadi, read [how we work together](CONTRIBUTING.md).

## Licence

The code is under the [MIT Licence](LICENSE). Some name lists in `tests/data` come from Wikidata (CC0) and Wiktionary (CC BY-SA 4.0) and keep those licences. See [the sources](docs/matcher-results.md#larger-check-on-collected-names).

All sample people and papers here are fictional.
