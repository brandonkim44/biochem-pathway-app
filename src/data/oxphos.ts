import type { PathwayData } from "../pathwayBuilder";

// ==========================================
// OXIDATIVE PHOSPHORYLATION DATA
// ==========================================

export const oxphos = {
  id: "oxphos",
  name: "Oxidative Phosphorylation",
  shortName: "Oxidative\nPhosphorylation",
  summary:
    "Electrons from NADH and FAD-linked pathways pass through the electron transport chain to oxygen. The released energy pumps protons across the inner mitochondrial membrane, creating an electrochemical gradient that drives ATP synthesis.",

  location: {
    organelle: "Mitochondrion",
    membrane: "Inner mitochondrial membrane",
    matrixSide: "Mitochondrial matrix",
    intermembraneSpace: "Intermembrane space",
  },

  metabolites: [
    {
      id: "nadh",
      name: "NADH",
      shortName: "NADH",
      formula: "NADH",
      image: "/assets/oxphos/nadh.svg",
      summary:
        "A reduced electron carrier. It donates 2 electrons to Complex I, which passes them to ubiquinone (CoQ).",
      role: "electron-carrier",
    },
    {
      id: "succinate",
      name: "Succinate",
      shortName: "Succinate",
      formula: "Succinate",
      summary:
        "A TCA-cycle intermediate. Complex II oxidizes it to fumarate, passing the electrons through its bound FAD and iron-sulfur centers to ubiquinone (CoQ).",
      role: "electron-donor",
    },
    {
      id: "fumarate",
      name: "Fumarate",
      shortName: "Fumarate",
      formula: "Fumarate",
      summary: "Made when Complex II oxidizes succinate. It returns to the TCA cycle, where fumarase hydrates it to malate.",
      role: "product",
    },
    {
      id: "matrix-protons",
      name: "Matrix H⁺",
      shortName: "Matrix H⁺",
      formula: "H⁺",
      summary:
        "Protons from the mitochondrial matrix. Complex IV combines them with electrons and oxygen to make water, so the oxygen's two new hydrogens come from here.",
      role: "substrate",
    },
    {
      id: "oxygen",
      name: "Oxygen",
      shortName: "O₂",
      formula: "O₂",
      image: "/assets/oxphos/oxygen.svg",
      summary:
        "The final electron acceptor of the electron transport chain. It is reduced to water at Complex IV.",
      role: "terminal-electron-acceptor",
    },
    {
      id: "water",
      name: "Water",
      shortName: "H₂O",
      formula: "H₂O",
      image: "/assets/oxphos/water.svg",
      summary: "Produced when oxygen accepts electrons and protons at Complex IV.",
      role: "product",
    },
    {
      id: "adp",
      name: "ADP",
      shortName: "ADP",
      formula: "ADP",
      image: "/assets/oxphos/adp.svg",
      summary: "Adenosine diphosphate. It is phosphorylated by ATP synthase to produce ATP.",
      role: "substrate",
    },
    {
      id: "atp",
      name: "ATP",
      shortName: "ATP",
      formula: "ATP",
      image: "/assets/oxphos/atp.svg",
      summary: "The complete oxidation of glucose to CO2 yields 30 ATP if only glycerol 3-phosphate shuttle is used to route NADH into the matrix, 32 ATP if only the malate-aspartate shuttle is used, and 31 ATP if both shuttles are used.",
      role: "product",
    },
  ],

  auxiliaryMolecules: [
    {
      id: "fadh2",
      name: "FADH₂",
      shortName: "FADH₂",
      summary:
        "The reduced FAD carried by Complex II. It forms when succinate is oxidized and passes its electrons through iron-sulfur centers to ubiquinone. FAD stays bound to Complex II rather than diffusing away.",
    },
    {
      id: "ubiquinone",
      name: "Ubiquinone",
      shortName: "CoQ",
      formula: "Q",
      image: "/assets/oxphos/ubiquinone.svg",
      summary:
        "A mobile, lipid-soluble electron carrier in the inner mitochondrial membrane. It accepts electrons (and protons) from Complex I and Complex II and is reduced to ubiquinol (QH₂).",
      role: "electron-carrier",
    },
    {
      id: "ubiquinol",
      name: "Ubiquinol",
      shortName: "QH₂",
      formula: "QH₂",
      image: "/assets/oxphos/ubiquinol.svg",
      summary:
        "The reduced form of ubiquinone (CoQH₂). It diffuses through the membrane from Complexes I and II to Complex III, carrying two electrons and two protons.",
      role: "electron-carrier",
    },
    {
      id: "cytochrome-c",
      name: "Cytochrome c",
      shortName: "Cyt c",
      image: "/assets/oxphos/cytochrome-c.svg",
      summary:
        "A small, mobile protein on the outer surface of the inner mitochondrial membrane. It carries one electron at a time from Complex III to Complex IV.",
      role: "electron-carrier",
    },
    {
      id: "protons-complex-i",
      name: "4H⁺ from Complex I",
      shortName: "4H⁺ (1)",
      formula: "4H⁺",
      image: "/assets/oxphos/proton.svg",
      summary:
        "Four protons pumped from the matrix into the intermembrane space by Complex I for every pair of electrons from NADH.",
      role: "gradient-component",
    },
    {
      id: "protons-complex-iii",
      name: "4H⁺ from Complex III",
      shortName: "4H⁺ (2)",
      formula: "4H⁺",
      image: "/assets/oxphos/proton.svg",
      summary:
        "Four protons moved into the intermembrane space by Complex III (through the Q cycle) for every pair of electrons.",
      role: "gradient-component",
    },
    {
      id: "protons-complex-iv",
      name: "2H⁺ from Complex IV",
      shortName: "2H⁺",
      formula: "2H⁺",
      image: "/assets/oxphos/proton.svg",
      summary:
        "Two protons pumped into the intermembrane space by Complex IV for every pair of electrons passed to oxygen.",
      role: "gradient-component",
    },
    {
      id: "intermembrane-protons",
      name: "Intermembrane H⁺",
      shortName: "Intermembrane H⁺",
      formula: "H⁺",
      image: "/assets/oxphos/proton.svg",
      summary:
        "Protons collected in the intermembrane space by Complexes I, III and IV. They build the proton-motive force, and their flow back into the matrix through ATP synthase powers ATP production.",
      role: "gradient-component",
    },
    {
      id: "phosphate",
      name: "Inorganic phosphate",
      shortName: "Pi",
      formula: "Pi",
      image: "/assets/oxphos/phosphate.svg",
      summary: "Imported into the mitochondrial matrix and used with ADP to synthesize ATP.",
      role: "substrate",
    },
  ],

  complexes: [
    {
      id: "complex-i",
      name: "Complex I",
      shortName: "NADH dehydrogenase",
      fullName: "NADH:ubiquinone oxidoreductase",
      image: "/assets/oxphos/complex-i.svg",
      summary:
        "Accepts 2 electrons from NADH and transfers them to ubiquinone, reducing it to ubiquinol. Pumps 4 protons from the matrix into the intermembrane space per pair of electrons.",
      function: "Electron transfer and proton pumping",
      inputs: ["nadh", "ubiquinone"],
      outputs: ["ubiquinol", "nad-plus"],
      protonsPumpedPer2e: 4,
    },
    {
      id: "complex-ii",
      name: "Complex II",
      shortName: "Succinate dehydrogenase",
      fullName: "Succinate:ubiquinone oxidoreductase",
      image: "/assets/oxphos/complex-ii.svg",
      summary:
        "Also known as succinate dehydrogenase, it transfers 2 electrons from succinate oxidation through enzyme-bound FAD and iron-sulfur centers to ubiquinone, producing ubiquinol. It does not pump protons.",
      function: "Electron transfer only",
      inputs: ["succinate", "ubiquinone"],
      outputs: ["fumarate", "ubiquinol"],
      protonsPumpedPer2e: 0,
    },
    {
      id: "complex-iii",
      name: "Complex III",
      shortName: "Cytochrome bc₁ complex",
      fullName: "Ubiquinol:cytochrome c oxidoreductase",
      image: "/assets/oxphos/complex-iii.svg",
      summary:
        "Transfers 2 electrons from ubiquinol to cytochrome c through the Q cycle. It transfers one electron at a time to two cytochrome c molecules and moves four protons to the intermembrane space per pair of electrons.",
      function: "Electron transfer and proton translocation",
      inputs: ["ubiquinol", "cytochrome-c"],
      outputs: ["ubiquinone", "reduced-cytochrome-c"],
      protonsPumpedPer2e: 4,
    },
    {
      id: "complex-iv",
      name: "Complex IV",
      shortName: "Cytochrome c oxidase",
      fullName: "Cytochrome c oxidase",
      image: "/assets/oxphos/complex-iv.svg",
      summary:
        "Accepts electrons from cytochrome c through Cu ions and heme groups, and transfers them to oxygen, reducing oxygen to water. It pumps 2 protons into the intermembrane space per pair of electrons.",
      function: "Oxygen reduction and proton pumping",
      inputs: ["reduced-cytochrome-c", "oxygen"],
      outputs: ["oxidized-cytochrome-c", "water"],
      protonsPumpedPer2e: 2,
    },
    {
      id: "atp-synthase",
      name: "ATP synthase",
      shortName: "Complex V",
      fullName: "F₀F₁-ATP synthase",
      image: "/assets/oxphos/atp-synthase.svg",
      summary:
        "Uses the energy of protons flowing from the intermembrane space back into the matrix to drive the phosphorylation of ADP into ATP.",
      function: "ATP synthesis",
      inputs: ["adp", "phosphate", "intermembrane-protons"],
      outputs: ["atp"],
      role: "chemiosmosis",
    },
  ],

  carriers: [
    {
      id: "ubiquinone-pool",
      name: "Ubiquinone pool",
      shortName: "CoQ pool",
      summary:
        "A shared pool of ubiquinone and ubiquinol within the inner mitochondrial membrane. It receives electrons from Complexes I and II and other mitochondrial dehydrogenases, then delivers them to Complex III.",
      mobility: "Lipid-soluble; moves within the inner membrane",
    },
    {
      id: "cytochrome-c-carrier",
      name: "Cytochrome c",
      shortName: "Cyt c",
      summary: "Transfers individual electrons from Complex III to Complex IV.",
      mobility: "Mobile peripheral membrane protein",
    },
  ],

  steps: [
    {
      id: "step-1",
      name: "NADH oxidation at Complex I",
      enzymeId: "complex-i",
      summary:
        "NADH donates two electrons to Complex I. The electrons reduce ubiquinone to ubiquinol, while four protons are pumped into the intermembrane space.",
      substrates: ["nadh"],
      products: ["nad-plus", "ubiquinone"],
      protonMovement: { direction: "matrix-to-intermembrane-space", amountPer2e: 4 },
      electronCount: 2,
    },
    {
      id: "step-2",
      name: "FAD-linked electron entry at Complex II",
      enzymeId: "complex-ii",
      summary:
        "Succinate is oxidized to fumarate by Complex II. Its enzyme-bound FAD accepts electrons and passes them through iron-sulfur centers to ubiquinone, forming ubiquinol. No protons are pumped.",
      substrates: ["succinate", "fadh2"],
      products: ["fumarate", "ubiquinone"],
      cofactors: ["fad", "iron-sulfur-clusters"],
      protonMovement: { direction: "none", amountPer2e: 0 },
      electronCount: 2,
    },
    {
      id: "step-3",
      name: "Electron transfer through the ubiquinone pool",
      summary:
        "Ubiquinol carries electrons from Complexes I and II, as well as other electron-entry pathways, to Complex III.",
      substrates: ["ubiquinol"],
      products: ["ubiquinone-at-complex-iii"],
      electronCount: 2,
      note: "Ubiquinone and ubiquinol are two redox states of the same mobile carrier pool.",
    },
    {
      id: "step-4",
      name: "Electron transfer through Complex III",
      enzymeId: "complex-iii",
      summary:
        "Complex III uses the Q cycle to transfer two electrons from ubiquinol to two cytochrome c molecules. Four protons are translocated into the intermembrane space per pair of electrons.",
      substrates: ["ubiquinol"],
      products: ["reduced-cytochrome-c"],
      protonMovement: { direction: "matrix-to-intermembrane-space", amountPer2e: 4 },
      electronCount: 2,
    },
    {
      id: "step-5",
      name: "Electron transfer through Complex IV",
      enzymeId: "complex-iv",
      summary:
        "Complex IV receives electrons from cytochrome c and transfers them to oxygen. Oxygen combines with electrons and matrix protons to form water. Two additional protons are pumped into the intermembrane space per pair of electrons.",
      substrates: ["reduced-cytochrome-c", "oxygen", "matrix-protons"],
      products: ["water"],
      protonMovement: { direction: "matrix-to-intermembrane-space", amountPer2e: 2 },
      electronCount: 2,
      note: "For every O₂ molecule reduced completely to two H₂O molecules, four pairs of electrons are required.",
    },
    {
      id: "step-6",
      name: "Formation of the proton-motive force",
      summary:
        "The proton pumping performed by Complexes I, III, and IV creates an electrochemical gradient across the inner mitochondrial membrane. This stores potential energy.",
      substrates: ["intermembrane-protons"],
      products: ["proton-motive-force"],
      protonMovement: { direction: "matrix-to-intermembrane-space", amountPer2e: 10 },
      note: "The proton-motive force consists of both a chemical gradient (difference in proton concentration) and an electrical gradient (difference in charge).",
    },
    {
      id: "step-7",
      name: "ATP synthesis by chemiosmosis",
      enzymeId: "atp-synthase",
      summary:
        "Protons flow down their electrochemical gradient through ATP synthase from the intermembrane space into the matrix. This drives rotation and conformational changes in the enzyme, allowing ADP and inorganic phosphate to form ATP.",
      substrates: ["adp", "phosphate", "intermembrane-protons"],
      products: ["atp"],
      protonMovement: {
        direction: "intermembrane-space-to-matrix",
        amountPerAtp: "Approximately 2.7 H+ through mammalian ATP synthase",
      },
      note: "The effective energetic cost of producing and exporting one ATP is often approximated as about four proton equivalents when phosphate import and ATP/ADP exchange are included.",
    },
  ],

  transportRoutes: [
    {
      id: "phosphate-import",
      name: "Phosphate import",
      transporter: "Mitochondrial phosphate carrier",
      summary:
        "Imports inorganic phosphate into the matrix, commonly by symport with a proton or an equivalent phosphate/OH- exchange mechanism.",
      direction: "intermembrane-space-to-matrix",
      substrates: ["phosphate", "intermembrane-protons"],
      products: ["matrix-phosphate"],
    },
    {
      id: "adp-atp-exchange",
      name: "ADP/ATP exchange",
      transporter: "Adenine nucleotide translocase",
      shortName: "ANT",
      summary:
        "Imports ADP into the matrix while exporting newly synthesized ATP to the cytosol. This electrogenic exchange is driven by the membrane potential.",
      direction: "ADP-in-ATP-out",
      substrates: ["cytosolic-adp"],
      products: ["cytosolic-atp"],
    },
  ],

  branchPoints: [
    {
      metaboliteId: "ubiquinone",
      name: "Electron entry into the ubiquinone pool",
      description:
        "Electrons can enter the ubiquinone pool through several routes, including Complex I, Complex II, and other mitochondrial dehydrogenases.",
      incomingStepIds: ["step-1", "step-2"],
      outgoingStepIds: ["step-3"],
    },
  ],

  totals: {
    perTwoElectronsFromNadh: {
      complexIProtonsPumped: 4,
      complexIIIProtonsPumped: 4,
      complexIVProtonsPumped: 2,
      totalProtonsPumped: 10,
      approximateAtpProduced: 2.5,
    },
    perTwoElectronsEnteringThroughComplexII: {
      complexIProtonsPumped: 0,
      complexIIIProtonsPumped: 4,
      complexIVProtonsPumped: 2,
      totalProtonsPumped: 6,
      approximateAtpProduced: 1.5,
    },
    perGlucoseFromCompleteAerobicOxidation: {
      nadhProducedByGlycolysis: 2,
      nadhProducedByPyruvateOxidation: 2,
      nadhProducedByTca: 6,
      totalNadh: 10,
      fadh2Equivalents: 2,
      approximateAtpFromNadh: 25,
      approximateAtpFromFadLinkedElectrons: 3,
      approximateAtpFromOxidativePhosphorylation: 28,
    },
  },

  regulation: [
    {
      name: "ADP availability",
      summary:
        "ATP synthesis accelerates when ADP is available. When cellular ATP demand is low and ADP is scarce, oxidative phosphorylation slows.",
    },
    {
      name: "Oxygen availability",
      summary:
        "Oxygen is the final electron acceptor. Without sufficient oxygen, electron flow through the respiratory chain eventually stops.",
    },
    {
      name: "Proton-motive force",
      summary:
        "A high proton-motive force opposes further proton pumping. ATP synthesis and proton re-entry help dissipate this gradient.",
    },
  ],

  exits: [
    {
      id: "atp-output",
      metaboliteId: "atp",
      destination: "Cellular energy-requiring processes",
      description: "ATP is exported from the mitochondrial matrix and used for cellular work.",
    },
    {
      id: "water-output",
      metaboliteId: "water",
      destination: "Cellular water pool",
      description: "Water produced by oxygen reduction joins the cellular water pool.",
    },
  ],
};

/**
 * This pathway is described in terms of complexes and carriers rather than enzymes and
 * metabolites, so it is adapted to the shape `buildFromData` understands:
 * - the metabolites, carriers and other molecules become rectangular magnets
 * - the five complexes become oval magnets
 * - each complex's inputs feed it and its outputs leave it
 */
const oxphosAliases: Record<string, string> = {
  // The magnet for cytochrome c stands for both its oxidized and reduced forms.
  "oxidized-cytochrome-c": "cytochrome-c",
  "reduced-cytochrome-c": "cytochrome-c",
};

export function oxphosToPathwayData(data: {
  location: { membrane: string };
  metabolites: Array<{ id: string; name: string; shortName: string; summary: string; role: string }>;
  auxiliaryMolecules: Array<{ id: string; name: string; shortName: string; summary: string }>;
  complexes: Array<{ id: string; name: string; summary: string; fullName: string; function: string }>;
  steps: Array<{
    enzymeId?: string;
    substrates: string[];
    products: string[];
    protonMovement?: { direction: string };
  }>;
  exits: Array<{ metaboliteId: string; destination: string }>;
}): PathwayData {
  const resolve = (ids: string[]) => ids.map((id) => ({ id: oxphosAliases[id] ?? id }));

  return {
    metabolites: [
      ...data.metabolites.map((m) => ({
        id: m.id,
        name: m.name,
        shortName: m.shortName,
        description: m.summary,
        kind:
          m.role === "product"
            ? ("product" as const)
            : m.role === "electron-carrier"
              ? ("carrier" as const)
              : ("substrate" as const),
      })),
      ...data.auxiliaryMolecules.map((m) => ({
        id: m.id,
        name: m.name,
        shortName: m.shortName,
        description: m.summary,
        kind: "carrier" as const,
      })),
    ],
    enzymes: data.complexes.map((complex) => ({
      id: complex.id,
      name: complex.name,
      shortName: complex.name,
      description: `${complex.fullName}. ${complex.summary}`,
      detail: `${complex.function} · ${data.location.membrane.toLowerCase()}`,
    })),
    steps: data.steps
      .filter((step) => step.enzymeId)
      .map((step) => ({
        enzymeId: step.enzymeId as string,
        substrates: resolve(step.substrates),
        // Each complex that pumps protons into the intermembrane space makes its own H⁺ magnet.
        products: [
          ...resolve(step.products),
          ...(step.protonMovement?.direction === "matrix-to-intermembrane-space"
            ? [{ id: `protons-${step.enzymeId}` }]
            : []),
        ],
      })),
    // CoQ is reduced by the electrons Complexes I and II hand it, becoming QH₂ (no enzyme step).
    links: [["ubiquinone", "ubiquinol"]],
    exits: data.exits,
  };
}
