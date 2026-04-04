export type SortValue = "az" | "za";

export function filterByLabel<T extends { label: string }>(
  items: T[],
  search: string,
): T[] {
  const q = search.toLowerCase().trim();
  if (!q) return items;
  return items.filter((item) => item.label.toLowerCase().includes(q));
}

export function sortByLabel<T extends { label: string }>(
  items: T[],
  sort: SortValue,
): T[] {
  return [...items].sort((a, b) =>
    sort === "az"
      ? a.label.localeCompare(b.label)
      : b.label.localeCompare(a.label),
  );
}
