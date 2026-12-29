# How Kadi looks

**Idea:** a quiet shadow-puppet tale. Dark jointed figures stand against a lit cloth, after the leather puppets of South India (*tholu bommalata*), with small holes that let the lamp through. The art is our own.

**Feeling:** gentle and warm, for someone who is grieving. Pictures carry the story and words are few. Nothing shouts, nothing flashes, and we never draw Death, a body or a funeral.

**One colour:** the gold thread, like the zari in a sari border. Everything else is ink on cream. It is the top line of the logo, which joins letters into a word. In the tale it is the wire along the road, the thread through the papers, and the string that ties them.

## The tale on the home page
The first five scenes share one place, one ground and one thread (`components/Story.tsx`). The story tells itself once per visit, about 35 seconds, each scene melting into the next. It waits until the picture is on screen, and pauses for the Pause button, a named knot, a swipe, an arrow key or a focused link. With reduced motion it does not start by itself. Page scrolling is never taken over. The rest of the page is ordinary sections.

1. A man in his chair, his four names hanging from the top line. 2. The same room. He fades and the chair stays. 3. The long road from office to office. 4. The clerk, larger than she is, and one wrong letter. 5. At night, one thread runs through every paper. No diya in this scene. 6. What ties the papers (press a link). 7. The offices in order. 8. What *kadi* means. 9. Questions. 10. Home, with the papers tied.

## Colours
| Token | Means |
|---|---|
| `--ground` cream, `--glow` | The lit cloth |
| `--shadow` | The puppets and the ground |
| `--lit` | Light through their holes |
| `--far`, `--mid` | Things further from the lamp |
| `--ink` | Words, the logo and things to press |
| `--thread` antique gold | What ties papers together. `--thread-text` for words, `--gold` on the dark ground |
| `--break` red | Where a name differs. Never for buttons |

A strong link is a whole line. Weak is dashed. Not proven is open in the middle. A conflict is open, red and tilted. The words always say it too. Never draw the wrong letter fixing itself: Kadi does not do that.

## Drawing
- `components/Puppet.tsx` is every person: pose them with joint angles, so she is the same woman in each scene.
- `components/Tale.tsx` holds the scenes. The middle 520 units of a scene always show, because a phone crops the sides.
- Solid shapes with punched dots and slits. No outlines, no gradients on figures. Lamplight is the only gradient.
- Motion is slow: a nod, steam, a few steps. With reduced motion, or in a browser without scroll animation, each scene stands still and complete.

## Logo
`components/Logo.tsx`: the English letters KADI hang from the Hindi top line. The I carries the curl of ी and the D carries the dot of ड़. Always one colour. `app/icon.svg` is the small version.

## Type
- **Laila** for headings: soft, and made for Hindi and English together.
- **Anek Devanagari** for everything else.
- **Rozha One** (headings) and **Mukta** (text) on the Hindi pages, so Hindi has its own voice.
- **Kalam** and **Courier Prime** only for names as they look on a paper.
- Sizes are the `--text-*` variables and gaps the `--space-*` variables in `app/globals.css`. Do not add new ones.

## Buttons, header and footer
- The main button is a dark plaque with a fine gold line inside. The second one is an outline. On the dark ground they are gold.
- Letters sit high in our reading fonts, so `.button` moves them down by `--drop`. Measure again if a font changes.
- Header: logo, the other language, and one action. Everything else is in the footer, in groups with plain headings, on the same ground the figures walk on.

## Papers
`PaperSheet` draws each paper and `PaperIcon` is its small version. Never add a national emblem, a real bank's logo or an exact copy of an official form.

## For every reader
- One step open at a time, with "Where to go" and "What to take".
- "Listen" reads a step aloud using only voices on the device.
- Body text is 18 px. Things you press are at least 44 px tall.

## Two languages

- **English comes first, in plain English.** No Hindi words mixed into the headlines.
- **Hindi is the whole site, at `/hi`.** Say it the way a Hindi speaker would, not word for word. Rules keep every number, condition and caution. Plain spoken Hindi, keeping the words people hear at the counter: PAN, PF, क्लेम, नॉमिनी. Names stay as printed on the paper, and rule sources stay in English.
- The English sentence is the key in `lib/i18n/hi.ts`. Change one without the other and `tests/hindi.test.ts` fails.
- The draft affidavit is in English only, and the Hindi page says so.
