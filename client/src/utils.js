export const categoryClass = (cat) =>
  cat.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+$/, "");