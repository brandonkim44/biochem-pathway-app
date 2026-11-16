export type Term = {
  name: string;
  /** Shorter text shown on the front of the magnet (falls back to `name`). */
  label?: string;
  kind: "substrate" | "enzyme" | "product" | "carrier";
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
};

export const sharedPositions = [
  [10, 14, -2.4],
  [42, 9, 1.7],
  [69, 21, -1.1],
  [25, 39, 2.2],
  [57, 47, -2.8],
  [12, 68, 1.2],
  [44, 73, -1.4],
  [74, 66, 2.6],
] as const;

function makeTerms(items: Array<[string, Term["kind"], string]>): Term[] {
  return items.map(([name, kind, note], index) => ({
    name,
    kind,
    note,
    x: sharedPositions[index][0],
    y: sharedPositions[index][1],
    rotate: sharedPositions[index][2],
  }));
}

// ==========================================
// GLYCOLYSIS DATA
// ==========================================

const glycolysis = {
  id: "glycolysis",
  name: "Glycolysis",
  shortName: "Glycolysis",

  summary:
    "A ten-step metabolic pathway that converts one glucose molecule into two pyruvate molecules, producing a net gain of two ATP and two NADH.",

  location: "Cytosol",

  totals: {
    glucoseConsumed: 1,
    pyruvateProduced: 2,
    atpConsumed: 2,
    atpProduced: 4,
    netATP: 2,
    nadhProduced: 2,
  },

  // 1. METABOLITES: main carbon-containing pathway intermediates
  metabolites: [
    {
      id: "glucose",
      name: "Glucose",
      shortName: "Glucose",
      carbonCount: 6,
      svg: "/assets/glycolysis/glucose.svg",
      description: "The six-carbon sugar that enters glycolysis.",
    },
    {
      id: "glucose-6-phosphate",
      name: "Glucose 6-phosphate",
      shortName: "G6P",
      carbonCount: 6,
      svg: "/assets/glycolysis/glucose-6-phosphate.svg",
      description: "Glucose phosphorylated at carbon 6, trapping it inside the cell.",
    },
    {
      id: "fructose-6-phosphate",
      name: "Fructose 6-phosphate",
      shortName: "F6P",
      carbonCount: 6,
      svg: "/assets/glycolysis/fructose-6-phosphate.svg",
      description: "An isomerized six-carbon sugar with a ketone group.",
    },
    {
      id: "fructose-1-6-bisphosphate",
      name: "Fructose 1,6-bisphosphate",
      shortName: "F1,6BP",
      carbonCount: 6,
      svg: "/assets/glycolysis/fructose-1-6-bisphosphate.svg",
      description:
        "The committed, phosphorylated intermediate that is split into two three-carbon molecules.",
    },
    {
      id: "glyceraldehyde-3-phosphate",
      name: "Glyceraldehyde 3-phosphate",
      shortName: "G3P",
      carbonCount: 3,
      svg: "/assets/glycolysis/glyceraldehyde-3-phosphate.svg",
      description: "A three-carbon sugar phosphate that enters the energy-producing payoff phase.",
    },
    {
      id: "dihydroxyacetone-phosphate",
      name: "Dihydroxyacetone phosphate",
      shortName: "DHAP",
      carbonCount: 3,
      svg: "/assets/glycolysis/dihydroxyacetone-phosphate.svg",
      description: "A three-carbon ketose phosphate that is isomerized into a second G3P molecule.",
    },
    {
      id: "1-3-bisphosphoglycerate",
      name: "1,3-Bisphosphoglycerate",
      shortName: "1,3-BPG",
      carbonCount: 3,
      svg: "/assets/glycolysis/1-3-bisphosphoglycerate.svg",
      description: "A high-energy three-carbon intermediate containing an acyl phosphate bond.",
    },
    {
      id: "3-phosphoglycerate",
      name: "3-Phosphoglycerate",
      shortName: "3-PG",
      carbonCount: 3,
      svg: "/assets/glycolysis/3-phosphoglycerate.svg",
      description: "A three-carbon intermediate formed when 1,3-BPG transfers its phosphate to ADP.",
    },
    {
      id: "2-phosphoglycerate",
      name: "2-Phosphoglycerate",
      shortName: "2-PG",
      carbonCount: 3,
      svg: "/assets/glycolysis/2-phosphoglycerate.svg",
      description: "A three-carbon intermediate with its phosphate group shifted to carbon 2.",
    },
    {
      id: "phosphoenolpyruvate",
      name: "Phosphoenolpyruvate",
      shortName: "PEP",
      carbonCount: 3,
      svg: "/assets/glycolysis/phosphoenolpyruvate.svg",
      description: "A high-phosphoryl-transfer-potential intermediate that drives ATP production.",
    },
    {
      id: "pyruvate",
      name: "Pyruvate",
      shortName: "Pyruvate",
      carbonCount: 3,
      svg: "/assets/glycolysis/pyruvate.svg",
      description: "The three-carbon end product of glycolysis.",
    },
  ],

  // 2. AUXILIARY MOLECULES: reactants, products, and cofactors
  auxiliaryMolecules: [
    {
      id: "atp",
      name: "Adenosine triphosphate",
      shortName: "ATP",
      type: "energy-carrier",
      svg: "/assets/glycolysis/atp.svg",
      description: "Donates phosphoryl groups and provides energy during the investment phase.",
    },
    {
      id: "adp",
      name: "Adenosine diphosphate",
      shortName: "ADP",
      type: "energy-carrier",
      svg: "/assets/glycolysis/adp.svg",
      description: "Accepts phosphoryl groups to form ATP during the payoff phase.",
    },
    {
      id: "nad-plus",
      name: "Nicotinamide adenine dinucleotide (oxidized)",
      shortName: "NAD+",
      type: "electron-carrier",
      svg: "/assets/glycolysis/nad-plus.svg",
      description: "Accepts electrons during the oxidation of glyceraldehyde 3-phosphate.",
    },
    {
      id: "nadh",
      name: "Nicotinamide adenine dinucleotide (reduced)",
      shortName: "NADH",
      type: "electron-carrier",
      svg: "/assets/glycolysis/nadh.svg",
      description: "Carries high-energy electrons generated during glycolysis.",
    },
    {
      id: "inorganic-phosphate",
      name: "Inorganic phosphate",
      shortName: "Pi",
      type: "substrate",
      svg: "/assets/glycolysis/inorganic-phosphate.svg",
      description: "Supplies a phosphate group during the oxidation of G3P.",
    },
    {
      id: "water",
      name: "Water",
      shortName: "H2O",
      type: "molecule",
      svg: "/assets/glycolysis/water.svg",
      description: "Consumed during the dehydration of 2-phosphoglycerate.",
    },
    {
      id: "proton",
      name: "Proton",
      shortName: "H+",
      type: "molecule",
      svg: "/assets/glycolysis/proton.svg",
      description: "Participates in proton balance during glycolytic reactions.",
    },
  ],

  // 3. ENZYMES: each has a short educational description
  enzymes: [
    {
      id: "hexokinase",
      name: "Hexokinase",
      shortName: "Hexokinase",
      description:
        "Transfers a phosphate group from ATP to glucose, producing glucose 6-phosphate. This traps glucose inside the cell and is the first irreversible step of glycolysis.",
    },
    {
      id: "phosphoglucose-isomerase",
      name: "Phosphoglucose isomerase",
      shortName: "PGI",
      description:
        "Rearranges glucose 6-phosphate from an aldose into the ketose sugar fructose 6-phosphate through an open-chain intermediate.",
    },
    {
      id: "phosphofructokinase-1",
      name: "Phosphofructokinase-1 (PFK-1)",
      shortName: "PFK-1",
      description:
        "Transfers a phosphate group from ATP to carbon 1 of fructose 6-phosphate, forming fructose 1,6-bisphosphate. This is the committed and highly regulated step of glycolysis.",
    },
    {
      id: "aldolase",
      name: "Aldolase",
      shortName: "Aldolase",
      description:
        "Cleaves fructose 1,6-bisphosphate into two three-carbon molecules: glyceraldehyde 3-phosphate and dihydroxyacetone phosphate.",
    },
    {
      id: "triose-phosphate-isomerase",
      name: "Triose phosphate isomerase",
      shortName: "TPI",
      description:
        "Reversibly converts dihydroxyacetone phosphate into glyceraldehyde 3-phosphate. This ensures both three-carbon products from aldolase can enter the payoff phase.",
    },
    {
      id: "glyceraldehyde-3-phosphate-dehydrogenase",
      name: "Glyceraldehyde 3-phosphate dehydrogenase",
      shortName: "GAPDH",
      description:
        "Oxidizes glyceraldehyde 3-phosphate and couples the oxidation to the addition of inorganic phosphate, producing 1,3-bisphosphoglycerate and NADH.",
    },
    {
      id: "phosphoglycerate-kinase",
      name: "Phosphoglycerate kinase",
      shortName: "PGK",
      description:
        "Transfers the high-energy phosphate from 1,3-bisphosphoglycerate to ADP, generating ATP and 3-phosphoglycerate. This is the first substrate-level phosphorylation in glycolysis.",
    },
    {
      id: "phosphoglycerate-mutase",
      name: "Phosphoglycerate mutase",
      shortName: "PGM",
      description:
        "Repositions the phosphate group from carbon 3 to carbon 2, converting 3-phosphoglycerate into 2-phosphoglycerate.",
    },
    {
      id: "enolase",
      name: "Enolase",
      shortName: "Enolase",
      description:
        "Removes a water molecule from 2-phosphoglycerate, producing phosphoenolpyruvate (PEP), a high-energy phosphate donor.",
    },
    {
      id: "pyruvate-kinase",
      name: "Pyruvate kinase",
      shortName: "Pyruvate kinase",
      description:
        "Transfers the phosphate group from PEP to ADP, generating ATP and pyruvate. This is the second substrate-level phosphorylation and the final irreversible step of glycolysis.",
    },
  ],

  // 4. REACTION STEPS: connects substrates, enzymes, and products
  steps: [
    {
      id: 1,
      phase: "investment",
      name: "Glucose phosphorylation",
      substrates: [{ id: "glucose", amount: 1 }],
      enzymeId: "hexokinase",
      reactants: [{ id: "atp", amount: 1 }],
      products: [{ id: "glucose-6-phosphate", amount: 1 }],
      byproducts: [{ id: "adp", amount: 1 }],
      cofactors: [{ name: "Mg2+", role: "stabilizes ATP phosphate groups" }],
      reversible: false,
      perGlucose: 1,
    },
    {
      id: 2,
      phase: "investment",
      name: "Isomerization of glucose 6-phosphate",
      substrates: [{ id: "glucose-6-phosphate", amount: 1 }],
      enzymeId: "phosphoglucose-isomerase",
      reactants: [],
      products: [{ id: "fructose-6-phosphate", amount: 1 }],
      byproducts: [],
      cofactors: [],
      reversible: true,
      perGlucose: 1,
    },
    {
      id: 3,
      phase: "investment",
      name: "Second phosphorylation",
      substrates: [{ id: "fructose-6-phosphate", amount: 1 }],
      enzymeId: "phosphofructokinase-1",
      reactants: [{ id: "atp", amount: 1 }],
      products: [{ id: "fructose-1-6-bisphosphate", amount: 1 }],
      byproducts: [{ id: "adp", amount: 1 }],
      cofactors: [{ name: "Mg2+", role: "coordinates ATP during phosphoryl transfer" }],
      reversible: false,
      perGlucose: 1,
    },
    {
      id: 4,
      phase: "investment",
      name: "Cleavage of fructose 1,6-bisphosphate",
      substrates: [{ id: "fructose-1-6-bisphosphate", amount: 1 }],
      enzymeId: "aldolase",
      reactants: [],
      products: [
        { id: "glyceraldehyde-3-phosphate", amount: 1 },
        { id: "dihydroxyacetone-phosphate", amount: 1 },
      ],
      byproducts: [],
      cofactors: [],
      reversible: true,
      perGlucose: 1,
    },
    {
      id: 5,
      phase: "investment",
      name: "Isomerization of DHAP",
      substrates: [{ id: "dihydroxyacetone-phosphate", amount: 1 }],
      enzymeId: "triose-phosphate-isomerase",
      reactants: [],
      products: [{ id: "glyceraldehyde-3-phosphate", amount: 1 }],
      byproducts: [],
      cofactors: [],
      reversible: true,
      perGlucose: 1,
    },
    {
      id: 6,
      phase: "payoff",
      name: "Oxidation and phosphorylation of G3P",
      substrates: [{ id: "glyceraldehyde-3-phosphate", amount: 1 }],
      enzymeId: "glyceraldehyde-3-phosphate-dehydrogenase",
      reactants: [
        { id: "inorganic-phosphate", amount: 1 },
        { id: "nad-plus", amount: 1 },
      ],
      products: [{ id: "1-3-bisphosphoglycerate", amount: 1 }],
      byproducts: [
        { id: "nadh", amount: 1 },
        { id: "proton", amount: 1 },
      ],
      cofactors: [],
      reversible: true,
      perGlucose: 2,
    },
    {
      id: 7,
      phase: "payoff",
      name: "First ATP-generating reaction",
      substrates: [{ id: "1-3-bisphosphoglycerate", amount: 1 }],
      enzymeId: "phosphoglycerate-kinase",
      reactants: [{ id: "adp", amount: 1 }],
      products: [{ id: "3-phosphoglycerate", amount: 1 }],
      byproducts: [{ id: "atp", amount: 1 }],
      cofactors: [{ name: "Mg2+", role: "supports nucleotide binding and phosphoryl transfer" }],
      reversible: true,
      perGlucose: 2,
    },
    {
      id: 8,
      phase: "payoff",
      name: "Phosphate rearrangement",
      substrates: [{ id: "3-phosphoglycerate", amount: 1 }],
      enzymeId: "phosphoglycerate-mutase",
      reactants: [],
      products: [{ id: "2-phosphoglycerate", amount: 1 }],
      byproducts: [],
      cofactors: [
        {
          name: "2,3-bisphosphoglycerate",
          role: "catalytic phosphate donor in the common mammalian phosphoglycerate mutase mechanism",
        },
      ],
      reversible: true,
      perGlucose: 2,
    },
    {
      id: 9,
      phase: "payoff",
      name: "Dehydration",
      substrates: [{ id: "2-phosphoglycerate", amount: 1 }],
      enzymeId: "enolase",
      reactants: [],
      products: [{ id: "phosphoenolpyruvate", amount: 1 }],
      byproducts: [{ id: "water", amount: 1 }],
      cofactors: [{ name: "Mg2+", role: "stabilizes reaction intermediates" }],
      reversible: true,
      perGlucose: 2,
    },
    {
      id: 10,
      phase: "payoff",
      name: "Second ATP-generating reaction",
      substrates: [{ id: "phosphoenolpyruvate", amount: 1 }],
      enzymeId: "pyruvate-kinase",
      reactants: [{ id: "adp", amount: 1 }],
      products: [{ id: "pyruvate", amount: 1 }],
      byproducts: [{ id: "atp", amount: 1 }],
      cofactors: [
        { name: "Mg2+", role: "supports nucleotide binding and catalysis" },
        { name: "K+", role: "required monovalent cation cofactor" },
      ],
      reversible: false,
      perGlucose: 2,
    },
  ],
};

type PathwayData = {
  metabolites: Array<{ id: string; name: string; shortName: string; description: string }>;
  enzymes: Array<{ id: string; name: string; shortName?: string; description: string }>;
  steps: Array<{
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
function buildFromData(data: PathwayData): { terms: Term[]; links: Array<[string, string]> } {
  const nameOf = new Map<string, string>();
  const terms: Term[] = [];
  const base = { x: 0, y: 0, rotate: 0 };

  data.metabolites.forEach((metabolite, index) => {
    nameOf.set(metabolite.id, metabolite.name);
    terms.push({
      ...base,
      name: metabolite.name,
      label: metabolite.shortName,
      kind: index === data.metabolites.length - 1 ? "product" : "substrate",
      shape: "rect",
      note: metabolite.description,
    });
  });

  data.enzymes.forEach((enzyme) => {
    nameOf.set(enzyme.id, enzyme.name);
    terms.push({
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
  });

  return { terms, links };
}

const glycolysisBuilt = buildFromData(glycolysis);

export const pathways: Pathway[] = [
  {
    id: glycolysis.id,
    name: glycolysis.name,
    shortName: glycolysis.shortName,
    summary: glycolysis.summary,
    terms: glycolysisBuilt.terms,
    links: glycolysisBuilt.links,
  },
  {
    id: "gluconeogenesis",
    name: "Gluconeogenesis",
    shortName: "Gluconeogenesis",
    summary:
      "The liver builds new glucose during fasting by bypassing irreversible glycolytic steps.",
    terms: makeTerms([
      ["Pyruvate", "substrate", "A three-carbon precursor for new glucose."],
      ["Pyruvate carboxylase", "enzyme", "Uses ATP and biotin to form oxaloacetate."],
      [
        "Oxaloacetate",
        "substrate",
        "A four-carbon intermediate that cannot cross the inner mitochondrial membrane.",
      ],
      ["PEP carboxykinase", "enzyme", "Uses GTP to make phosphoenolpyruvate."],
      ["Fructose 1,6-bisphosphate", "substrate", "A key branch point shared with glycolysis."],
      ["Fructose 1,6-bisphosphatase", "enzyme", "Performs a major regulated bypass step."],
      ["Glucose 6-phosphatase", "enzyme", "Removes the final phosphate in the ER."],
      ["Glucose", "product", "Released to help maintain blood glucose."],
    ]),
  },
  {
    id: "ppp",
    name: "Pentose Phosphate Pathway",
    shortName: "Pentose Phosphate",
    summary: "A flexible side route that supplies reducing power and sugars for nucleotides.",
    terms: makeTerms([
      ["Glucose 6-phosphate", "substrate", "The glycolytic intermediate that enters the pathway."],
      ["G6P dehydrogenase", "enzyme", "The rate-limiting enzyme of the oxidative phase."],
      ["6-Phosphogluconate", "substrate", "An oxidative-phase intermediate."],
      ["NADPH", "carrier", "Provides reducing power for synthesis and antioxidant defense."],
      ["Ribulose 5-phosphate", "product", "The oxidative phase’s five-carbon product."],
      ["Ribose 5-phosphate", "product", "A sugar needed to build nucleotides."],
      ["Transketolase", "enzyme", "Moves two-carbon units; requires thiamine pyrophosphate."],
      ["Fructose 6-phosphate", "product", "Returns carbon skeletons to glycolysis."],
    ]),
  },
  {
    id: "tca",
    name: "TCA Cycle",
    shortName: "TCA Cycle",
    summary: "Acetyl groups are oxidized to CO₂ while reduced electron carriers are collected.",
    terms: makeTerms([
      ["Acetyl-CoA", "substrate", "A two-carbon acetyl group enters the cycle."],
      ["Citrate synthase", "enzyme", "Condenses acetyl-CoA with oxaloacetate."],
      ["Citrate", "substrate", "The first six-carbon intermediate of the cycle."],
      ["Isocitrate dehydrogenase", "enzyme", "A regulated step that produces NADH and CO₂."],
      ["α-Ketoglutarate", "substrate", "A five-carbon keto acid and amino acid precursor."],
      ["Succinyl-CoA", "substrate", "Its thioester bond drives substrate-level phosphorylation."],
      ["FADH₂", "carrier", "Carries electrons from succinate dehydrogenase."],
      ["Oxaloacetate", "product", "Regenerated to accept another acetyl group."],
    ]),
  },
  {
    id: "oxphos",
    name: "Oxidative Phosphorylation",
    shortName: "Oxidative\nPhosphorylation",
    summary: "Electron transfer pumps protons, whose return powers the synthesis of ATP.",
    terms: makeTerms([
      ["NADH", "substrate", "Donates two electrons to Complex I."],
      ["Complex I", "enzyme", "Transfers electrons to ubiquinone and pumps protons."],
      ["Ubiquinone", "carrier", "A mobile lipid-soluble electron carrier, also called CoQ."],
      ["Complex III", "enzyme", "Passes electrons to cytochrome c and pumps protons."],
      ["Cytochrome c", "carrier", "A small mobile protein carrying one electron at a time."],
      ["Complex IV", "enzyme", "Reduces oxygen to water and pumps protons."],
      ["Proton gradient", "carrier", "Stores potential energy across the inner membrane."],
      ["ATP synthase", "product", "Lets protons return while phosphorylating ADP."],
    ]),
  },
];

/**
 * The correct arrows for a pathway as [from, to] pairs. Pathways without explicit `links`
 * list their `terms` in pathway order, so every molecule feeds the one listed after it.
 */
export function correctLinks(pathway: Pathway): Array<[string, string]> {
  if (pathway.links) return pathway.links;
  return pathway.terms.slice(1).map((term, index) => [pathway.terms[index].name, term.name]);
}
