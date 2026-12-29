# Working together

Each person works in their own clone, signed in to their own GitHub account, so commits carry the right name.

## Bhavesh: first-time setup
Accept the collaborator invite on GitHub first. Then, on your own computer (Node 22 or newer):

```
git clone https://github.com/TashStack-18/kadi.git
cd kadi
git config user.name "Bhavesh Lakhmani"
git config user.email "313246163+bhaveshlakhmani25-ui@users.noreply.github.com"
npm install
npm test
git switch -c logic
git push -u origin logic
```

Open that folder in Claude Code and say: *"Read CLAUDE.md. I am Bhavesh. Start track B of the plan."*

Clone on your own computer. Working through remote control on Tashvi's computer would push with Tashvi's account.

## Every day
1. Commit each finished step and push your branch.
2. When a plan task passes `npm run check`, open a pull request to `main`.
3. Merge with **Create a merge commit**, not squash, so every commit is kept.
4. Then run `git pull origin main` on your branch.

`main` must always build, because the live site is deployed from it.
