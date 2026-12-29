# Kadi

**Many papers. One person.**

**Live site:** https://kadi-sigma.vercel.app

When someone dies, their name is often spelt differently across their papers, and that can stall the family's claim. Kadi (Hindi for "link") is a website that compares the papers, shows what differs and which claim it can hold up, and lists what to correct first, at which office, with what proof.

Built for CodeSolstice 2026, theme "Worst Day Ever", by team Claude's Clan: Tashvi Adhlakha and Bhavesh Lakhmani.

## Status

Working: comparing names, linking papers by shared numbers, asking the family when unsure, ordering the fixes, and a draft affidavit PDF. Families add photos or type the details. Photos are read on their own phone or computer with [Tesseract](https://github.com/naptha/tesseract.js), a free text reader, and are never uploaded. Plain code compares the names, and no paper details go to an AI service.

Photo reading can get letters wrong, so doubtful boxes are marked and the family checks every detail. It has been tested on 7 made-up papers, tilted and blurred by computer, not on real papers or handwriting. It reads English print only.

An earlier version that reads photos with Claude is still in the code (`app/api/read`), but the site does not use it.

## How well the matcher does

- 100 made-up name pairs: no two different people were called the same person.
- Over 45,000 pairs of different names from Wikidata: none were joined. Most are easy pairs, so this is not an accuracy figure.
- Most real spelling variants go to the family as a question. That is on purpose: a wrong "same person" is the costly mistake.

Claude wrote the labels for the 100 pairs, and a person has not checked them yet. See the [results and limits](docs/matcher-results.md).

## Run it

Needs Node 22 or newer.

```
npm install
npm run dev
```

Run every check with `npm run check`. See the [design](docs/superpowers/specs/2026-12-29-kadi-design.md), the [plan](docs/superpowers/plans/2026-12-29-kadi-plan.md) and [how we work together](CONTRIBUTING.md).

## What it does

- Compare names across a PAN card, bank passbook, PF record and death certificate
- Link papers that share an account, PAN or UAN number into a proof chain
- Put the fixes in order for bank and EPF claims
- Draft a "one and the same person" affidavit with the evidence

All sample people and papers in this repository are fictional.

## AI disclosure

Claude Code (Anthropic) is used to help research, plan and write this project. See [AI disclosure and contributions](docs/AI-DISCLOSURE.md).

## Limits

Kadi gives guidance, not legal advice. Steps vary by state and institution.
