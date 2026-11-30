import type { SourceMeta } from "../types";

/** Date the current redcord.cz was observed for this prototype. */
export const OBSERVED = "2026-11-01";

export const src = (
  path: string,
  approval: SourceMeta["approval"] = "pending",
  note?: string,
): SourceMeta => ({
  sourceUrl: path.startsWith("http") ? path : `https://www.redcord.cz${path}`,
  observedOn: OBSERVED,
  approval,
  ...(note ? { note } : {}),
});

/** New copy written for the prototype; requires native Czech review and owner approval. */
export const proposal = (note?: string): SourceMeta => ({
  sourceUrl: "prototype",
  observedOn: OBSERVED,
  approval: "proposal",
  ...(note ? { note } : {}),
});

/** Invented demo data — never publish. */
export const illustrative = (
  note = "Ilustrační data pro ověření rozhraní. Nejde o skutečnou nabídku.",
): SourceMeta => ({
  sourceUrl: "prototype",
  observedOn: OBSERVED,
  approval: "illustrative",
  note,
});

/** Date redcord.com (manufacturer, Redcord AS) was read for this prototype. */
export const OBSERVED_REDCORD_COM = "2026-11-30";

/**
 * Facts taken from the manufacturer's site redcord.com, rewritten in Czech in our own words
 * (no copied text, images or code). Pending until the owner confirms them for the Czech market.
 */
export const fromRedcordCom = (path: string, note?: string): SourceMeta => ({
  sourceUrl: `https://www.redcord.com${path}`,
  observedOn: OBSERVED_REDCORD_COM,
  approval: "pending",
  note: [
    "Fakta z webu výrobce redcord.com, text napsán vlastními slovy. Ověřit s vlastníkem pro český trh.",
    note,
  ]
    .filter(Boolean)
    .join(" "),
});
