export type Term = {
  name: string;
  kind: "substrate" | "enzyme" | "product" | "carrier";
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

export const pathways: Pathway[] = [
  {
    id: "glycolysis",
    name: "Glycolysis",
    shortName: "Glycolysis",
    summary: "Glucose is split into pyruvate, capturing a little energy along the way.",
    terms: makeTerms([
      ["Glucose", "substrate", "A six-carbon sugar and the starting fuel."],
      ["Hexokinase", "enzyme", "Traps glucose in the cell using one ATP."],
      [
        "Fructose 1,6-bisphosphate",
        "substrate",
        "The committed, activated six-carbon intermediate.",
      ],
      ["Aldolase", "enzyme", "Splits the six-carbon sugar into two trioses."],
      ["NADH", "carrier", "Carries high-energy electrons to other reactions."],
      ["Phosphoenolpyruvate", "substrate", "A high-energy phosphate donor, often called PEP."],
      ["Pyruvate kinase", "enzyme", "Makes ATP in the final irreversible step."],
      ["2 Pyruvate", "product", "Three-carbon end products of glycolysis."],
    ]),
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
 * The correct arrows for a pathway as [from, to] pairs. Each pathway's `terms` array is
 * written in pathway order, so every molecule feeds the one listed after it.
 */
export function correctLinks(pathway: Pathway): Array<[string, string]> {
  return pathway.terms.slice(1).map((term, index) => [pathway.terms[index].name, term.name]);
}
