# How Kadi looks

**Idea:** in Hindi, one line along the top joins separate letters into a word. Kadi (कड़ी, "link") finds the line that joins separate papers into one person. That line is a ballpoint pen line, and it runs through the whole site.

**Feeling:** the home page starts loud and crooked, like the worst day, and straightens as the papers join up. It mixes maximalism, anti-design, brutalism and doodles. The working pages use the same parts, but stay square and calm.

## The story on the home page
1. Four names shout at once. 2. His empty chair, in silence. 3. The pile of papers. 4. The counter, and one wrong letter. 5. The line straightens: what still matches. 6. What *kadi* means. 7. The steps in order. 8. Questions. 9. She walks home with the papers tied.

## Meaning of each element
| Element | Means | Never use it for |
|---|---|---|
| Ballpoint blue `#1b27d1` | A tie between papers, the pen, something to press | Text highlights |
| Orange `#ff5a2b` | Where a name breaks | Buttons |
| Marigold `#ffb800` | The top of every page | Body text |
| Sky `#c4e4ff` | A quiet field, the PAN card | |
| Pale yellow `#fff0b8` | A notice to read | |

A strong link is a whole line. Weak is dashed. Not proven is open in the middle. A conflict is open, orange and crooked. The words always say it too. On the home page, never draw the wrong letter fixing itself: Kadi does not do that.

## Logo
`components/Logo.tsx`: the English letters KADI hang from the Hindi top line. The I carries the curl of ी and the D carries the dot of ड़. Always one colour. `app/icon.svg` is the small version.

## Type
- **Anek Devanagari:** everything. Wide and heavy for headings, condensed for the PF record.
- **Kalam:** handwriting. Only for the counter's words, the quiet line and names written by hand.
- **Courier Prime:** only the name on the passbook.
- Sizes are the `--text-*` variables and gaps the `--space-*` variables in `app/globals.css`. Do not add new ones. Big pieces also follow the height of the screen, so each scene fits a laptop.

## Doodles
`Doodle` draws strokes as they scroll into view, with CSS only. Browsers without that feature, and people who ask for less motion, see the finished drawing. The line leaves each scene at the bottom centre and enters the next at the top centre.

## Papers
`PaperSheet` draws each paper and `PaperIcon` is its small version. Never add a national emblem, a real bank's logo or an exact copy of an official form.

## For every reader
- One step open at a time, with "Where to go" and "What to take".
- "Listen" reads a step aloud using only voices on the device.
- Body text is 18 px. Things you press are at least 44 px tall.
