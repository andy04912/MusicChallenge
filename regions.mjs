// The playable catalogs, shared by the server, the database and every page.
// Codes are stored with songs, games and scores; never rename an existing one.
export const regions = {
  tw: "華語",
  kr: "K-POP",
  en: "英文",
  jp: "日文",
};
export const isRegion = (value) =>
  typeof value === "string" && Object.hasOwn(regions, value);
