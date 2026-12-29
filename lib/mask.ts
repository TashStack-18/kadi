/** For PAN, account and UAN numbers. Full numbers must never reach the screen. */
export function mask(value: string | null): string {
  const plain = (value ?? "").replace(/[^a-z0-9]/gi, "");
  if (!plain) return "Not on this paper";
  return plain.length > 4 ? `•••• ${plain.slice(-4)}` : "••••";
}
