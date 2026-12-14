export type Term = {
  name: string;
  /** Shorter text shown on the front of the magnet (falls back to `name`). */
  label?: string;
  kind: "substrate" | "enzyme" | "product" | "carrier";
  /** Small caption on the back of the magnet (falls back to `kind`). */
  detail?: string;
  /** Enzymes are drawn as smaller oval magnets. */
  shape?: "rect" | "oval";
  note: string;
  x: number;
  y: number;
  rotate: number;
};

export type Pathway = {
  id: string;
  name: string;
  shortName: string;
  summary: string;
  terms: Term[];
  /**
   * Explicit correct arrows as [from, to] term names. When omitted, `terms` is assumed
   * to be written in pathway order and each term feeds the next one.
   */
  links?: Array<[string, string]>;
  /** Cyclic pathways are revealed as a ring, like the textbook diagram. */
  ring?: boolean;
  /** Magnet centres (% of the fridge, by name) for a hand-drawn reveal; narrow screens use the automatic layout. */
  diagram?: Record<string, [number, number]>;
};
