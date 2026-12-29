/** Draws the *Hindi words* of an English headline under the logo's top line. */
export function Hinglish({ children }: { children: string }) {
  return children.split("*").map((part, index) =>
    index % 2 ? (
      <span key={index} className="hinglish" lang="hi-Latn">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
