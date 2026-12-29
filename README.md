# Kadi

**Many papers. One person.**

**Live site:** https://kadi-sigma.vercel.app

When someone dies, their name is often spelt differently across their papers, and that can stall the family's claim. Kadi (Hindi for "link") is a website that compares the papers, shows what differs and which claim it can hold up, and lists what to correct first, at which office, with what proof.

Built for CodeSolstice 2026, theme "Worst Day Ever", by team Claude's Clan: Tashvi Adhlakha and Bhavesh Lakhmani.

## Status

Working: comparing names, linking papers by shared numbers, asking the family when unsure, ordering the fixes, and a draft affidavit PDF. Families can type the details.

Photo reading is built but needs an `ANTHROPIC_API_KEY`. It has been tested with stand-in replies, not yet with the real AI. The matcher has not yet been measured on hand-labelled name pairs.

## Run it

Needs Node 22 or newer.

```
npm install
npm run dev
```

Run every check with `npm run check`. See the [design](docs/superpowers/specs/2026-12-29-kadi-design.md), the [plan](docs/superpowers/plans/2026-12-29-kadi-plan.md) and [how we work together](CONTRIBUTING.md).

## Planned first version

- Compare names across a PAN card, bank passbook, PF record and death certificate
- Link papers that share an account, PAN or UAN number into a proof chain
- Put the fixes in order for bank and EPF claims
- Draft a "one and the same person" affidavit with the evidence

All sample people and papers in this repository are fictional.

## AI disclosure

Claude Code (Anthropic) is used to help research, plan and write this project. See [AI disclosure and contributions](docs/AI-DISCLOSURE.md).

## Limits

Kadi gives guidance, not legal advice. Steps vary by state and institution.
