// ==========================================
// CITRIC ACID (TCA) CYCLE DATA
// ==========================================

export const tca = {
  id: "tca",
  name: "Citric Acid Cycle",
  shortName: "TCA Cycle",

  summary:
    "A cyclic metabolic pathway that oxidizes acetyl-CoA to CO2 while generating NADH, reduced ubiquinone, and GTP (or ATP). It also supplies intermediates for amino acid and other biosynthetic pathways.",

  location: "Mitochondrial matrix",

  cycle: {
    isCyclic: true,
    startingMetabolite: "oxaloacetate",
    endingMetabolite: "oxaloacetate",
    regeneratedMetabolite: "oxaloacetate",
    description:
      "Oxaloacetate combines with acetyl-CoA to form citrate and is regenerated at the end of the cycle, allowing another acetyl group to enter.",
  },

  totals: {
    acetylCoAConsumed: 1,
    co2Produced: 2,
    nadhProduced: 3,
    ubiquinolProduced: 1,
    gtpProduced: 1,
    atpEquivalentProduced: 1,
  },

  // 1. METABOLITES: main carbon-containing intermediates
  metabolites: [
    {
      id: "acetyl-coa",
      name: "Acetyl coenzyme A",
      shortName: "Acetyl-CoA",
      carbonCount: 2,
      svg: "/assets/tca/acetyl-coa.svg",
      description:
        "Produced from pyruvate, where citrate synthase combines it with oxaloacetate to form citrate.",
    },
    {
      id: "citrate",
      name: "Citrate",
      shortName: "Citrate",
      carbonCount: 6,
      svg: "/assets/tca/citrate.svg",
      description:
        "A six-carbon tricarboxylic acid formed when acetyl-CoA combines with oxaloacetate. It is the first major intermediate of the cycle.",
    },
    {
      id: "cis-aconitate",
      name: "cis-Aconitate",
      shortName: "cis-Aconitate",
      carbonCount: 6,
      svg: "/assets/tca/cis-aconitate.svg",
      description:
        "A transient six-carbon intermediate formed when aconitase removes water from citrate. It is subsequently rehydrated to form isocitrate.",
    },
    {
      id: "isocitrate",
      name: "Isocitrate",
      shortName: "Isocitrate",
      carbonCount: 6,
      svg: "/assets/tca/isocitrate.svg",
      description:
        "A six-carbon structural isomer of citrate. It is oxidized and decarboxylated to produce alpha-ketoglutarate.",
    },
    {
      id: "alpha-ketoglutarate",
      name: "Alpha-ketoglutarate",
      shortName: "α-KG",
      carbonCount: 5,
      svg: "/assets/tca/alpha-ketoglutarate.svg",
      description:
        "A five-carbon alpha-keto acid formed by oxidative decarboxylation of isocitrate. It is also an important precursor in amino acid metabolism.",
    },
    {
      id: "succinyl-coa",
      name: "Succinyl-CoA",
      shortName: "Succinyl-CoA",
      carbonCount: 4,
      svg: "/assets/tca/succinyl-coa.svg",
      description:
        "A four-carbon intermediate containing a high-energy thioester bond. Its conversion to succinate drives substrate-level phosphorylation.",
    },
    {
      id: "succinate",
      name: "Succinate",
      shortName: "Succinate",
      carbonCount: 4,
      svg: "/assets/tca/succinate.svg",
      description:
        "A four-carbon dicarboxylic acid formed when succinyl-CoA is converted into succinate. It is oxidized to fumarate by succinate dehydrogenase.",
    },
    {
      id: "fumarate",
      name: "Fumarate",
      shortName: "Fumarate",
      carbonCount: 4,
      svg: "/assets/tca/fumarate.svg",
      description:
        "A four-carbon dicarboxylic acid containing a trans double bond. It is hydrated to form L-malate.",
    },
    {
      id: "l-malate",
      name: "L-Malate",
      shortName: "Malate",
      carbonCount: 4,
      svg: "/assets/tca/l-malate.svg",
      description:
        "A four-carbon hydroxy dicarboxylic acid formed by hydration of fumarate. It is oxidized to regenerate oxaloacetate.",
      stereochemistry: "L-malate; the biologically relevant stereoisomer.",
    },
    {
      id: "oxaloacetate",
      name: "Oxaloacetate",
      shortName: "OAA",
      carbonCount: 4,
      svg: "/assets/tca/oxaloacetate.svg",
      description:
        "A four-carbon keto acid that combines with acetyl-CoA to form citrate. It is regenerated at the end of each cycle.",
    },
  ],

  // 2. AUXILIARY MOLECULES: reactants, products, and cofactors
  auxiliaryMolecules: [
    {
      id: "acetyl-coa",
      name: "Acetyl coenzyme A",
      shortName: "Acetyl-CoA",
      type: "substrate",
      svg: "/assets/tca/acetyl-coa.svg",
      description:
        "Carries a two-carbon acetyl group into the cycle, where it combines with oxaloacetate.",
    },
    {
      id: "coenzyme-a",
      name: "Coenzyme A",
      shortName: "CoA-SH",
      type: "cofactor",
      svg: "/assets/tca/coenzyme-a.svg",
      description:
        "A carrier of acyl groups. It is released when acetyl-CoA or succinyl-CoA transfers its acyl group during the cycle.",
    },
    {
      id: "nad-plus",
      name: "Nicotinamide adenine dinucleotide (oxidized)",
      shortName: "NAD+",
      type: "electron-carrier",
      svg: "/assets/glycolysis/nad-plus.svg",
      description: "Accepts electrons during the oxidation of isocitrate, alpha-ketoglutarate, and malate.",
    },
    {
      id: "nadh",
      name: "Nicotinamide adenine dinucleotide (reduced)",
      shortName: "NADH",
      type: "electron-carrier",
      svg: "/assets/glycolysis/nadh.svg",
      description: "Carries high-energy electrons generated during three oxidation reactions per cycle.",
    },
    {
      id: "fad",
      name: "Flavin adenine dinucleotide (oxidized)",
      shortName: "FAD",
      type: "electron-carrier",
      svg: "/assets/tca/fad.svg",
      description:
        "An enzyme-bound electron carrier used by succinate dehydrogenase during the oxidation of succinate.",
    },
    {
      id: "ubiquinone",
      name: "Ubiquinone",
      shortName: "CoQ",
      type: "electron-carrier",
      svg: "/assets/tca/ubiquinone.svg",
      description:
        "A lipid-soluble electron carrier in the inner mitochondrial membrane that accepts electrons from Complex II and other respiratory-chain enzymes.",
    },
    {
      id: "ubiquinol",
      name: "Ubiquinol",
      shortName: "CoQH2",
      type: "electron-carrier",
      svg: "/assets/tca/ubiquinol.svg",
      description: "The reduced form of ubiquinone. It transfers electrons into the electron transport chain.",
    },
    {
      id: "gdp",
      name: "Guanosine diphosphate",
      shortName: "GDP",
      type: "energy-carrier",
      svg: "/assets/tca/gdp.svg",
      description: "Accepts a phosphoryl group during substrate-level phosphorylation to produce GTP.",
    },
    {
      id: "gtp",
      name: "Guanosine triphosphate",
      shortName: "GTP",
      type: "energy-carrier",
      svg: "/assets/tca/gtp.svg",
      description: "Produced by succinyl-CoA synthetase through substrate-level phosphorylation.",
    },
    {
      id: "adp",
      name: "Adenosine diphosphate",
      shortName: "ADP",
      type: "energy-carrier",
      svg: "/assets/glycolysis/adp.svg",
      description:
        "Accepts a phosphoryl group in tissues containing the ATP-producing succinyl-CoA synthetase isoform.",
    },
    {
      id: "atp",
      name: "Adenosine triphosphate",
      shortName: "ATP",
      type: "energy-carrier",
      svg: "/assets/glycolysis/atp.svg",
      description: "Can be generated directly by the ATP-producing isoform of succinyl-CoA synthetase.",
    },
    {
      id: "inorganic-phosphate",
      name: "Inorganic phosphate",
      shortName: "Pi",
      type: "molecule",
      svg: "/assets/glycolysis/inorganic-phosphate.svg",
      description: "Combines with GDP or ADP during substrate-level phosphorylation.",
    },
    {
      id: "water",
      name: "Water",
      shortName: "H2O",
      type: "molecule",
      svg: "/assets/glycolysis/water.svg",
      description:
        "Consumed during citrate synthesis and fumarate hydration, and released during the aconitase reaction.",
    },
    {
      id: "carbon-dioxide",
      name: "Carbon dioxide",
      shortName: "CO2",
      type: "product",
      svg: "/assets/gluconeogenesis/carbon-dioxide.svg",
      description: "Released during the two oxidative decarboxylation reactions of the cycle.",
    },
    {
      id: "proton",
      name: "Proton",
      shortName: "H+",
      type: "molecule",
      svg: "/assets/glycolysis/proton.svg",
      description: "Participates in proton balance during oxidation and reduction reactions.",
    },
  ],

  // 3. ENZYMES
  enzymes: [
    {
      id: "citrate-synthase",
      name: "Citrate synthase",
      shortName: "Citrate synthase",
      description:
        "Catalyzes the condensation of the acetyl group from acetyl-CoA with oxaloacetate to form six-carbon citrate. The hydrolysis of the acetyl-CoA thioester helps drive the reaction forward.",
    },
    {
      id: "aconitase",
      name: "Aconitase",
      shortName: "Aconitase",
      description:
        "Reversibly converts citrate into isocitrate through the intermediate cis-aconitate. It removes and then adds water to rearrange the hydroxyl group without changing the carbon count. Aconitase contains an iron-sulfur center that participates in substrate binding and catalysis.",
    },
    {
      id: "isocitrate-dehydrogenase",
      name: "Isocitrate dehydrogenase",
      shortName: "IDH",
      description:
        "Oxidizes isocitrate and then decarboxylates the resulting intermediate to produce alpha-ketoglutarate, CO2, and NADH. It is a major regulatory point of the cycle.",
    },
    {
      id: "alpha-ketoglutarate-dehydrogenase",
      name: "Alpha-ketoglutarate dehydrogenase complex",
      shortName: "α-KGDH",
      description:
        "Oxidatively decarboxylates alpha-ketoglutarate and attaches CoA to form succinyl-CoA, producing NADH and CO2. It uses TPP, lipoamide, FAD, NAD+, and CoA.",
    },
    {
      id: "succinyl-coa-synthetase",
      name: "Succinyl-CoA synthetase",
      shortName: "SCS",
      description:
        "Uses the energy released from succinyl-CoA thioester cleavage to generate GTP or ATP from GDP or ADP and inorganic phosphate. This is the cycle's substrate-level phosphorylation reaction.",
    },
    {
      id: "succinate-dehydrogenase",
      name: "Succinate dehydrogenase",
      shortName: "SDH",
      description:
        "Oxidizes succinate to fumarate using enzyme-bound FAD, transferring electrons through iron-sulfur centers to ubiquinone. It is also Complex II of the electron transport chain.",
    },
    {
      id: "fumarase",
      name: "Fumarase",
      shortName: "Fumarase",
      description:
        "Catalyzes the reversible hydration of fumarate to form L-malate, using a carbanion transition state. ",
    },
    {
      id: "malate-dehydrogenase",
      name: "Malate dehydrogenase",
      shortName: "MDH",
      description:
        "Oxidizes L-malate to oxaloacetate while reducing NAD+ to NADH. This regenerates oxaloacetate so another acetyl-CoA can enter the cycle.",
    },
  ],

  // 4. REACTION STEPS: each step is one turn of the cycle
  steps: [
    {
      id: 1,
      phase: "cycle",
      name: "Citrate formation",
      substrates: [
        { id: "oxaloacetate", amount: 1 },
        { id: "acetyl-coa", amount: 1 },
      ],
      enzymeId: "citrate-synthase",
      reactants: [{ id: "water", amount: 1 }],
      products: [
        { id: "citrate", amount: 1 },
        { id: "coenzyme-a", amount: 1 },
      ],
      byproducts: [],
      cofactors: [{ name: "Mg2+", role: "Supports substrate binding and catalysis." }],
      reversible: false,
      perAcetylCoA: 1,
      regulation: { inhibitedBy: ["ATP", "NADH", "Succinyl-CoA", "Citrate"] },
    },
    {
      id: 2,
      phase: "cycle",
      name: "Citrate isomerization",
      substrates: [{ id: "citrate", amount: 1 }],
      enzymeId: "aconitase",
      reactants: [],
      products: [{ id: "isocitrate", amount: 1 }],
      intermediates: [{ id: "cis-aconitate", amount: 1 }],
      byproducts: [],
      cofactors: [
        {
          name: "[4Fe-4S] iron-sulfur cluster",
          role: "Coordinates the substrate and participates in catalysis.",
        },
      ],
      reversible: true,
      perAcetylCoA: 1,
      note: "The reaction proceeds through dehydration of citrate to cis-aconitate followed by rehydration to isocitrate.",
    },
    {
      id: 3,
      phase: "cycle",
      name: "Oxidative decarboxylation of isocitrate",
      substrates: [{ id: "isocitrate", amount: 1 }],
      enzymeId: "isocitrate-dehydrogenase",
      reactants: [{ id: "nad-plus", amount: 1 }],
      products: [
        { id: "alpha-ketoglutarate", amount: 1 },
        { id: "carbon-dioxide", amount: 1 },
        { id: "nadh", amount: 1 },
        { id: "proton", amount: 1 },
      ],
      byproducts: [],
      cofactors: [{ name: "Mg2+ or Mn2+", role: "Required divalent metal ion for catalysis." }],
      reversible: false,
      perAcetylCoA: 1,
      regulation: { activatedBy: ["ADP", "Ca2+"], inhibitedBy: ["ATP", "NADH"] },
    },
    {
      id: 4,
      phase: "cycle",
      name: "Oxidative decarboxylation of alpha-ketoglutarate",
      substrates: [{ id: "alpha-ketoglutarate", amount: 1 }],
      enzymeId: "alpha-ketoglutarate-dehydrogenase",
      reactants: [
        { id: "nad-plus", amount: 1 },
        { id: "coenzyme-a", amount: 1 },
      ],
      products: [
        { id: "succinyl-coa", amount: 1 },
        { id: "carbon-dioxide", amount: 1 },
        { id: "nadh", amount: 1 },
        { id: "proton", amount: 1 },
      ],
      byproducts: [],
      cofactors: [
        { name: "Thiamine pyrophosphate (TPP)", role: "Helps decarboxylate alpha-ketoglutarate." },
        {
          name: "Lipoamide",
          role: "Transfers reaction intermediates and electrons between enzyme active sites.",
        },
        { name: "FAD", role: "Accepts electrons during regeneration of oxidized lipoamide." },
        { name: "Mg2+", role: "Supports TPP-dependent catalysis." },
      ],
      reversible: false,
      perAcetylCoA: 1,
      regulation: { inhibitedBy: ["NADH", "Succinyl-CoA"], activatedBy: ["Ca2+"] },
    },
    {
      id: 5,
      phase: "cycle",
      name: "Substrate-level phosphorylation",
      substrates: [{ id: "succinyl-coa", amount: 1 }],
      enzymeId: "succinyl-coa-synthetase",
      reactants: [
        { id: "gdp", amount: 1 },
        { id: "inorganic-phosphate", amount: 1 },
      ],
      products: [
        { id: "succinate", amount: 1 },
        { id: "coenzyme-a", amount: 1 },
        { id: "gtp", amount: 1 },
      ],
      byproducts: [],
      cofactors: [{ name: "Mg2+", role: "Supports nucleotide binding and catalysis." }],
      reversible: true,
      perAcetylCoA: 1,
      alternativeReaction: {
        reactants: [
          { id: "adp", amount: 1 },
          { id: "inorganic-phosphate", amount: 1 },
        ],
        products: [{ id: "atp", amount: 1 }],
        note: "Some succinyl-CoA synthetase isoforms produce ATP rather than GTP.",
      },
    },
    {
      id: 6,
      phase: "cycle",
      name: "Succinate oxidation",
      substrates: [{ id: "succinate", amount: 1 }],
      enzymeId: "succinate-dehydrogenase",
      reactants: [{ id: "ubiquinone", amount: 1 }],
      products: [
        { id: "fumarate", amount: 1 },
        { id: "ubiquinol", amount: 1 },
      ],
      byproducts: [],
      cofactors: [
        {
          name: "Enzyme-bound FAD",
          role: "Initially accepts electrons from succinate and is subsequently reoxidized.",
        },
        { name: "Iron-sulfur clusters", role: "Transfer electrons toward ubiquinone." },
      ],
      reversible: false,
      perAcetylCoA: 1,
      note: "FAD is tightly bound to succinate dehydrogenase. It is reduced and reoxidized during catalysis; free FADH2 is not released as a soluble product.",
      location: "Inner mitochondrial membrane",
      regulation: { inhibitedBy: ["Oxaloacetate"] },
    },
    {
      id: 7,
      phase: "cycle",
      name: "Fumarate hydration",
      substrates: [{ id: "fumarate", amount: 1 }],
      enzymeId: "fumarase",
      reactants: [{ id: "water", amount: 1 }],
      products: [{ id: "l-malate", amount: 1 }],
      byproducts: [],
      cofactors: [],
      reversible: true,
      perAcetylCoA: 1,
    },
    {
      id: 8,
      phase: "cycle",
      name: "Oxidation of malate",
      substrates: [{ id: "l-malate", amount: 1 }],
      enzymeId: "malate-dehydrogenase",
      reactants: [{ id: "nad-plus", amount: 1 }],
      products: [
        { id: "oxaloacetate", amount: 1 },
        { id: "nadh", amount: 1 },
        { id: "proton", amount: 1 },
      ],
      byproducts: [],
      cofactors: [],
      reversible: true,
      perAcetylCoA: 1,
      note: "Although the reaction has an unfavorable standard free-energy change, it proceeds because oxaloacetate is rapidly consumed by citrate synthase.",
    },
  ],

  // 5. CYCLE CONNECTIONS: defines the loop for pathway rendering
  cycleConnections: [
    { from: "oxaloacetate", to: "citrate", stepId: 1, type: "cycle-entry" },
    { from: "l-malate", to: "oxaloacetate", stepId: 8, type: "cycle-regeneration" },
  ],

  // 6. PATHWAY EXITS: TCA intermediates can enter other pathways
  exits: [
    {
      id: "citrate-to-lipid-synthesis",
      metaboliteId: "citrate",
      destination: "fatty-acid-and-cholesterol-synthesis",
      description:
        "Citrate can be transported into the cytosol and cleaved to provide acetyl-CoA for fatty acid and cholesterol synthesis.",
    },
    {
      id: "alpha-ketoglutarate-to-amino-acid",
      metaboliteId: "alpha-ketoglutarate",
      destination: "glutamate-and-amino-acid-metabolism",
      description:
        "Alpha-ketoglutarate can accept an amino group to form glutamate, connecting the TCA cycle to amino acid metabolism.",
    },
    {
      id: "succinyl-coa-to-heme",
      metaboliteId: "succinyl-coa",
      destination: "heme-biosynthesis",
      description: "Succinyl-CoA combines with glycine to initiate heme biosynthesis.",
    },
    {
      id: "oxaloacetate-to-amino-acid",
      metaboliteId: "oxaloacetate",
      destination: "aspartate-and-amino-acid-metabolism",
      description:
        "Oxaloacetate can accept an amino group to form aspartate, linking the cycle to amino acid metabolism.",
    },
  ],
};
