export function sortProducts<T extends { variants: { priceRSD: number }[]; badges?: string[] }>(
  products: T[],
  sort: string | null,
): T[] {
  const sorted = [...products];
  switch (sort) {
    case "price-asc":
      return sorted.sort(
        (a, b) => (a.variants[0]?.priceRSD ?? 0) - (b.variants[0]?.priceRSD ?? 0),
      );
    case "price-desc":
      return sorted.sort(
        (a, b) => (b.variants[0]?.priceRSD ?? 0) - (a.variants[0]?.priceRSD ?? 0),
      );
    case "newest":
      return sorted.sort((a, b) => {
        const aNew = a.badges?.includes("new") ? 1 : 0;
        const bNew = b.badges?.includes("new") ? 1 : 0;
        return bNew - aNew;
      });
    default:
      return sorted;
  }
}
