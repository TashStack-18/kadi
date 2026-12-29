# Kadi: read this first

Hackathon project (CodeSolstice, theme "Worst Day Ever"), due **30 Dec 2026, 11:59 PM IST**. A website that helps a bereaved family see which name differences across papers can hold up a claim, and what to fix first.

- Design: `docs/superpowers/specs/2026-12-29-kadi-design.md`
- Plan, split into two tracks: `docs/superpowers/plans/2026-12-29-kadi-plan.md`
- Look of the site: `DESIGN.md`
- Rule research: `docs/research/`

## Who does what
| Person | GitHub | Branch | Owns |
|---|---|---|---|
| Tashvi | TashStack-18 | `screens` | `app/`, `components/`, `lib/read/`, `lib/blackout/` |
| Bhavesh | bhaveshlakhmani25-ui | `logic` | `lib/match/`, `lib/chain/`, `lib/case/`, `lib/pdf/`, `lib/rules/` |

**Work out whose copy this is before editing:** run `git config user.email`. Work only on that person's track and branch. `lib/types.ts` and `lib/sample/` are shared: tell the other person before changing them.

## Commands
`npm run dev`, `npm test`, `npm run typecheck`, `npm run build`, or `npm run check` for the last three.

## Rules
- Keep `CaseInput` in and `CaseResult` out. Matching, linking and deciding are plain code, never an AI call.
- Unsure goes to the family. Never auto-fix a "different person".
- Never add a legal rule without a source, link and date in `lib/rules/rules.ts`. If it cannot be confirmed, mark it `unconfirmed`.
- Fictional data only. Never commit a real person's paper, number or an API key.
- Never log paper contents. Mask PAN, account and UAN numbers on screen.
- Write for a grieving reader on a phone: short sentences, plain words.
- Commit small and often, under the name of the person whose work it is. Do not commit in someone else's name.
