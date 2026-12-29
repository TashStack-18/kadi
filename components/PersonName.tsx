import { nameParts } from "@/lib/nameParts";

/** A name as printed on a paper, with the part that differs from the reference marked. */
export function PersonName({ name, reference }: { name: string; reference: string | null }) {
  return nameParts(name, reference).map((part, index) =>
    part.differs ? <mark key={index}>{part.text}</mark> : <span key={index}>{part.text}</span>,
  );
}
