/** Finds cards that satisfy a drag-and-drop answer. Used by validation and by worked examples. */

/** A selection of cards adding up to the target, or null. */
export function findSum(items: { id: string; value?: number }[], target: number): string[] | null {
  let totals = new Map<number, string[]>([[0, []]]);
  for (const { id, value } of items) {
    if (value === undefined) return null;
    const next = new Map(totals);
    for (const [total, used] of totals) {
      if (!next.has(total + value)) next.set(total + value, [...used, id]);
    }
    totals = next;
  }
  return totals.get(target) ?? null;
}

/** One different accepted card for each target, or null. */
export function findFill(
  accepted: string[][],
  used: ReadonlySet<string> = new Set(),
): string[] | null {
  const [first, ...rest] = accepted;
  if (!first) return [];
  for (const item of first) {
    if (used.has(item)) continue;
    const others = findFill(rest, new Set([...used, item]));
    if (others) return [item, ...others];
  }
  return null;
}
