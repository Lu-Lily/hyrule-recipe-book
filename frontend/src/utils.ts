export const categoryClass = (cat: string): string =>
  cat.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+$/, "");