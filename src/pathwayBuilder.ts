import type { Term } from "./types";

export type PathwayData = {
  location?: string | string[];
  cycle?: { isCyclic: boolean };
  metabolites: Array<{
    id: string;
    name: string;
    shortName: string;
    description: string;
    kind?: Term["kind"];
  }>;
  enzymes: Array<{
    id: string;
    name: string;
    shortName?: string;
    description: string;
    detail?: string;
  }>;
  /** Arrows drawn directly between two magnets, by id (no enzyme in between). */
  links?: Array<[string, string]>;
  exits?: Array<{ metaboliteId: string; destination: string }>;
  steps: Array<{
    phase?: string;
    compartment?: string;
    location?: string;
    intermediates?: Array<{ id: string }>;
    substrates: Array<{ id: string }>;
    enzymeId: string;
    products: Array<{ id: string }>;
  }>;
};

/**
 * Builds the magnets and the correct arrows from a detailed pathway data object.
 * Metabolites are rectangular magnets and enzymes are oval ones. Every step reads
 * substrate -> enzyme -> product, so each enzyme sits between what it consumes and makes.
 */
// "heme-biosynthesis" -> "heme biosynthesis"; text that already has spaces is left as written.
const destinationLabel = (destination: string) =>
  (destination.includes(" ") ? destination : destination.replace(/-/g, " ")).toLowerCase();

export function buildFromData(data: PathwayData): { terms: Term[]; links: Array<[string, string]> } {
  const nameOf = new Map<string, string>();
  const terms: Term[] = [];
  const base = { x: 0, y: 0, rotate: 0 };

  data.metabolites.forEach((metabolite, index) => {
    nameOf.set(metabolite.id, metabolite.name);
    // Molecules that leave the pathway for another one (e.g. back into glycolysis) are products.
    const exit = data.exits?.find((e) => e.metaboliteId === metabolite.id);
    // In a cycle nothing is a final product: the last molecule is regenerated and exits
    // are side branches, so those stay ordinary intermediates.
    const cyclic = Boolean(data.cycle?.isCyclic);
    const isProduct = !cyclic && (index === data.metabolites.length - 1 || Boolean(exit));
    terms.push({
      ...base,
      name: metabolite.name,
      label: metabolite.shortName,
      kind: metabolite.kind ?? (isProduct ? "product" : "substrate"),
      detail: exit
        ? `${cyclic ? "can feed" : "product · exits to"} ${destinationLabel(exit.destination)}`
        : undefined,
      shape: "rect",
      note: metabolite.description,
    });
  });

  // Enzymes remember where they act and whether they bypass an irreversible glycolytic step.
  const compartmentLabel = (id: string) => id.replace(/-/g, " ");
  const detailFor = (enzymeId: string) => {
    const steps = data.steps.filter((step) => step.enzymeId === enzymeId);
    const pathwayPlace = typeof data.location === "string" ? data.location : undefined;
    const places = [
      ...new Set(
        steps.flatMap((step) => {
          const place = step.compartment ?? step.location ?? pathwayPlace;
          return place ? [compartmentLabel(place).toLowerCase()] : [];
        }),
      ),
    ];
    const phaseLabels: Record<string, string> = {
      bypass: "bypass enzyme",
      investment: "investment-phase enzyme",
      payoff: "payoff-phase enzyme",
      oxidative: "oxidative-phase enzyme",
      nonoxidative: "nonoxidative-phase enzyme",
      branch: "branch-point enzyme",
    };
    const label =
      (steps.some((step) => step.phase === "bypass") ? phaseLabels.bypass : undefined) ??
      steps.map((step) => phaseLabels[step.phase ?? ""]).find(Boolean) ??
      "enzyme";
    return [label, ...(places.length ? [places.join(" & ")] : [])].join(" · ");
  };

  data.enzymes.forEach((enzyme) => {
    nameOf.set(enzyme.id, enzyme.name);
    terms.push({
      detail: enzyme.detail ?? detailFor(enzyme.id),
      ...base,
      name: enzyme.name,
      label: enzyme.shortName,
      kind: "enzyme",
      shape: "oval",
      note: enzyme.description,
    });
  });

  const seen = new Set<string>();
  const links: Array<[string, string]> = [];
  const add = (fromId: string, toId: string) => {
    const from = nameOf.get(fromId);
    const to = nameOf.get(toId);
    if (!from || !to || seen.has(`${from}>${to}`)) return;
    seen.add(`${from}>${to}`);
    links.push([from, to]);
  };

  data.steps.forEach((step) => {
    step.substrates.forEach((substrate) => add(substrate.id, step.enzymeId));
    step.products.forEach((product) => add(step.enzymeId, product.id));
    // An enzyme-bound intermediate (e.g. cis-aconitate) sits between the enzyme's input and output.
    step.intermediates?.forEach((mid) => {
      add(step.enzymeId, mid.id);
      add(mid.id, step.enzymeId);
    });
  });

  data.links?.forEach(([from, to]) => add(from, to));

  return { terms, links };
}
