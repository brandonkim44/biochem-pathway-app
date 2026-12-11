// ==========================================
// PENTOSE PHOSPHATE PATHWAY DATA
// ==========================================

export const pentosePhosphatePathway = {
  id: "ppp",
  name: "Pentose Phosphate Pathway",
  shortName: "Pentose Phosphate",

  summary:
    "A cytosolic metabolic pathway that oxidizes glucose 6-phosphate to generate NADPH and rearranges pentose sugars to produce ribose 5-phosphate or glycolytic intermediates.",

  location: "Cytosol",

  totals: {
    oxidativePhase: {
      glucose6PhosphateConsumed: 1,
      nadphProduced: 2,
      carbonDioxideProduced: 1,
      ribulose5PhosphateProduced: 1,
    },
    nonoxidativeReferenceUnit: {
      xylulose5PhosphateConsumed: 2,
      ribose5PhosphateConsumed: 1,
      fructose6PhosphateProduced: 2,
      glyceraldehyde3PhosphateProduced: 1,
    },
  },

  // 1. METABOLITES: main carbon-containing pathway intermediates
  metabolites: [
    {
      id: "glucose-6-phosphate",
      name: "Glucose 6-phosphate",
      shortName: "G6P",
      carbonCount: 6,
      svg: "/assets/glycolysis/glucose-6-phosphate.svg",
      description:
        "Three six-carbon phosphorylated glucose molecules enter the oxidative phase of the pentose phosphate pathway.",
    },
    {
      id: "6-phosphoglucono-delta-lactone",
      name: "6-Phosphoglucono-delta-lactone",
      shortName: "6-PGL",
      carbonCount: 6,
      svg: "/assets/ppp/6-phosphoglucono-delta-lactone.svg",
      description:
        "A six-carbon cyclic lactone formed by oxidation of glucose 6-phosphate. It is subsequently hydrolyzed into 6-phosphogluconate.",
    },
    {
      id: "6-phosphogluconate",
      name: "6-Phosphogluconate",
      shortName: "6-PG",
      carbonCount: 6,
      svg: "/assets/ppp/6-phosphogluconate.svg",
      description:
        "A six-carbon sugar acid produced by hydrolysis of 6-phosphoglucono-delta-lactone. It undergoes oxidative decarboxylation to form ribulose 5-phosphate.",
    },
    {
      id: "ribulose-5-phosphate",
      name: "D-Ribulose 5-phosphate",
      shortName: "Ru5P",
      carbonCount: 5,
      svg: "/assets/ppp/ribulose-5-phosphate.svg",
      description:
        "A five-carbon ketopentose produced during the oxidative phase. Three Ru5P molecules are formed from the three G6P starting molecules. One Ru5P undergoes isomerization to form R5P and two Ru5P molecules undergo epimerization to form Xu5P.",
      stereochemistry:
        "D-ribulose configuration; C3 is the stereocenter altered during conversion to D-xylulose 5-phosphate.",
    },
    {
      id: "ribose-5-phosphate",
      name: "D-Ribose 5-phosphate",
      shortName: "R5P",
      carbonCount: 5,
      svg: "/assets/ppp/ribose-5-phosphate.svg",
      description:
        "A five-carbon aldopentose used in nucleotide and nucleic acid synthesis. Any excess R5P is eventually converted to F6P and G3P for glycolysis or gluconeogenesis.",
      stereochemistry:
        "D-ribose configuration; formed from D-ribulose 5-phosphate by aldose-ketose isomerization.",
    },
    {
      id: "xylulose-5-phosphate",
      name: "D-Xylulose 5-phosphate",
      shortName: "X5P",
      carbonCount: 5,
      svg: "/assets/ppp/xylulose-5-phosphate.svg",
      description:
        "Two Xu5P molecules are formed by epimerization of Ru5P. It supplies two-carbon units during transketolase reactions. The two Xu5P molecules branch into transketolase reactions, producing S7P and G3P, and F6P and G3P.",
      stereochemistry: "D-xylulose configuration; differs from D-ribulose 5-phosphate at C3.",
    },
    {
      id: "sedoheptulose-7-phosphate",
      name: "Sedoheptulose 7-phosphate",
      shortName: "S7P",
      carbonCount: 7,
      svg: "/assets/ppp/sedoheptulose-7-phosphate.svg",
      description:
        "A seven-carbon sugar phosphate produced when transketolase transfers a two-carbon unit from Xu5P to R5P.",
    },
    {
      id: "glyceraldehyde-3-phosphate",
      name: "Glyceraldehyde 3-phosphate",
      shortName: "G3P",
      carbonCount: 3,
      svg: "/assets/glycolysis/glyceraldehyde-3-phosphate.svg",
      description:
        "A three-carbon glycolytic intermediate. It can return to glycolysis or be recycled by gluconeogenesis. Transaldolase converts G3P and S7P to F6P and E4P.",
    },
    {
      id: "erythrose-4-phosphate",
      name: "D-Erythrose 4-phosphate",
      shortName: "E4P",
      carbonCount: 4,
      svg: "/assets/ppp/erythrose-4-phosphate.svg",
      description:
        "A four-carbon sugar phosphate formed during the transaldolase reaction. It can be used in a subsequent transketolase reaction with Xu5P to form a second F6P and a G3P.",
    },
    {
      id: "fructose-6-phosphate",
      name: "Fructose 6-phosphate",
      shortName: "F6P",
      carbonCount: 6,
      svg: "/assets/glycolysis/fructose-6-phosphate.svg",
      description:
        "A six-carbon glycolytic intermediate. When the need for R5P is greater than the demand for NADPH, F6P is taken from glycolysis and used to produce R5P by reversal of the transaldolase and transketolase reactions.",
    },
  ],

  // 2. AUXILIARY MOLECULES: reactants, products, and cofactors
  auxiliaryMolecules: [
    {
      id: "nadp-plus",
      name: "Nicotinamide adenine dinucleotide phosphate (oxidized)",
      shortName: "NADP+",
      type: "electron-carrier",
      svg: "/assets/glycolysis/nad-plus.svg",
      description: "Accepts electrons during the two oxidative reactions of the oxidative phase.",
    },
    {
      id: "nadph",
      name: "Nicotinamide adenine dinucleotide phosphate (reduced)",
      shortName: "NADPH",
      type: "electron-carrier",
      svg: "/assets/glycolysis/nadh.svg",
      description:
        "Provides reducing power for fatty acid synthesis, cholesterol synthesis, and antioxidant defense.",
    },
    {
      id: "water",
      name: "Water",
      shortName: "H2O",
      type: "molecule",
      svg: "/assets/glycolysis/water.svg",
      description: "Consumed during hydrolysis of 6-phosphoglucono-delta-lactone.",
    },
    {
      id: "proton",
      name: "Proton",
      shortName: "H+",
      type: "molecule",
      svg: "/assets/glycolysis/proton.svg",
      description: "Participates in proton balance during the oxidative reactions.",
    },
    {
      id: "carbon-dioxide",
      name: "Carbon dioxide",
      shortName: "CO2",
      type: "product",
      svg: "/assets/gluconeogenesis/carbon-dioxide.svg",
      description: "Released during oxidative decarboxylation of 6-phosphogluconate.",
    },
    {
      id: "inorganic-phosphate",
      name: "Inorganic phosphate",
      shortName: "Pi",
      type: "molecule",
      svg: "/assets/glycolysis/inorganic-phosphate.svg",
      description:
        "Inorganic phosphate is not consumed or produced as a net product of the main oxidative PPP sequence.",
    },
  ],

  // 3. ENZYMES
  enzymes: [
    {
      id: "glucose-6-phosphate-dehydrogenase",
      name: "Glucose 6-phosphate dehydrogenase",
      shortName: "G6PDH",
      description:
        "Oxidizes glucose 6-phosphate to 6-phosphoglucono-delta-lactone while reducing NADP+ to NADPH. It is the first major regulated step of the oxidative phase.",
    },
    {
      id: "6-phosphogluconolactonase",
      name: "6-Phosphogluconolactonase",
      shortName: "6PGL",
      description:
        "Hydrolyzes the lactone ring of 6-phosphoglucono-delta-lactone using water, producing 6-phosphogluconate.",
    },
    {
      id: "6-phosphogluconate-dehydrogenase",
      name: "6-Phosphogluconate dehydrogenase",
      shortName: "6PGDH",
      description:
        "Oxidatively decarboxylates 6-phosphogluconate, producing ribulose 5-phosphate, CO2, and a second NADPH molecule.",
    },
    {
      id: "ribose-5-phosphate-isomerase",
      name: "Ribose 5-phosphate isomerase",
      shortName: "RPI",
      description:
        "Reversibly converts Ru5P from a ketopentose into the aldopentose R5P through an open-chain intermediate. One R5P molecule is produced when it branches from the oxidative phase.",
    },
    {
      id: "ribulose-5-phosphate-3-epimerase",
      name: "Ribulose 5-phosphate 3-epimerase",
      shortName: "RPE",
      description:
        "Reversibly changes the stereochemistry of Ru5P, producing Xu5P. Two Xu5P molecules are produced when it branches from the oxidative phase.",
    },
    {
      id: "transketolase",
      name: "Transketolase",
      shortName: "TK",
      description:
        "Transfers a two-carbon unit between sugar phosphates. It requires thiamine pyrophosphate (TPP) and Mg2+ for catalysis.",
    },
    {
      id: "transaldolase",
      name: "Transaldolase",
      shortName: "TA",
      description:
        "Transfers a three-carbon unit from S7P to G3P, producing F6P and E4P. It uses a Schiff base intermediate to hydrolyze the bond between C3 and C4.",
    },
  ],

  // 4. REACTION STEPS: a directed graph, not a single linear sequence
  steps: [
    // ---------- OXIDATIVE PHASE ----------
    {
      id: 1,
      phase: "oxidative",
      name: "Oxidation of glucose 6-phosphate",
      compartment: "cytosol",
      substrates: [{ id: "glucose-6-phosphate", amount: 1 }],
      enzymeId: "glucose-6-phosphate-dehydrogenase",
      reactants: [{ id: "nadp-plus", amount: 1 }],
      products: [
        { id: "6-phosphoglucono-delta-lactone", amount: 1 },
        { id: "nadph", amount: 1 },
        { id: "proton", amount: 1 },
      ],
      cofactors: [],
      reversible: false,
      perG6P: 1,
      regulation: { activatedBy: ["NADP+"], inhibitedBy: ["NADPH"] },
    },
    {
      id: 2,
      phase: "oxidative",
      name: "Hydrolysis of 6-phosphogluconolactone",
      compartment: "cytosol",
      substrates: [{ id: "6-phosphoglucono-delta-lactone", amount: 1 }],
      enzymeId: "6-phosphogluconolactonase",
      reactants: [{ id: "water", amount: 1 }],
      products: [{ id: "6-phosphogluconate", amount: 1 }],
      cofactors: [],
      reversible: false,
      perG6P: 1,
    },
    {
      id: 3,
      phase: "oxidative",
      name: "Oxidative decarboxylation",
      compartment: "cytosol",
      substrates: [{ id: "6-phosphogluconate", amount: 1 }],
      enzymeId: "6-phosphogluconate-dehydrogenase",
      reactants: [{ id: "nadp-plus", amount: 1 }],
      products: [
        { id: "ribulose-5-phosphate", amount: 1 },
        { id: "carbon-dioxide", amount: 1 },
        { id: "nadph", amount: 1 },
        { id: "proton", amount: 1 },
      ],
      cofactors: [{ name: "Mg2+ or Mn2+", role: "Supports enzyme catalysis." }],
      reversible: false,
      perG6P: 1,
    },

    // ---------- BRANCH POINT: RIBULOSE 5-PHOSPHATE ----------
    {
      id: 4,
      phase: "branch",
      name: "Isomerization to ribose 5-phosphate",
      compartment: "cytosol",
      substrates: [{ id: "ribulose-5-phosphate", amount: 1 }],
      enzymeId: "ribose-5-phosphate-isomerase",
      reactants: [],
      products: [{ id: "ribose-5-phosphate", amount: 1 }],
      cofactors: [],
      reversible: true,
      perRu5P: 1,
      branch: {
        id: "ribulose-5-phosphate-fate",
        outcome: "ribose-5-phosphate",
        purpose: "nucleotide-synthesis",
      },
    },
    {
      id: 5,
      phase: "branch",
      name: "Epimerization to xylulose 5-phosphate",
      compartment: "cytosol",
      substrates: [{ id: "ribulose-5-phosphate", amount: 1 }],
      enzymeId: "ribulose-5-phosphate-3-epimerase",
      reactants: [],
      products: [{ id: "xylulose-5-phosphate", amount: 1 }],
      cofactors: [],
      reversible: true,
      perRu5P: 1,
      branch: {
        id: "ribulose-5-phosphate-fate",
        outcome: "xylulose-5-phosphate",
        purpose: "nonoxidative-phase",
      },
    },

    // ---------- NONOXIDATIVE PHASE ----------
    {
      id: 6,
      phase: "nonoxidative",
      name: "First two-carbon transfer",
      compartment: "cytosol",
      substrates: [
        { id: "xylulose-5-phosphate", amount: 1 },
        { id: "ribose-5-phosphate", amount: 1 },
      ],
      enzymeId: "transketolase",
      reactants: [],
      products: [
        { id: "glyceraldehyde-3-phosphate", amount: 1 },
        { id: "sedoheptulose-7-phosphate", amount: 1 },
      ],
      cofactors: [
        {
          name: "Thiamine pyrophosphate (TPP)",
          role: "Temporarily carries the two-carbon unit during transfer.",
        },
        { name: "Mg2+", role: "Supports TPP-dependent catalysis." },
      ],
      reversible: true,
      referenceStoichiometry: {
        xylulose5Phosphate: 2,
        ribose5Phosphate: 1,
        occurrence: 1,
      },
      note: "The two-carbon unit from xylulose 5-phosphate is transferred to ribose 5-phosphate. In the three-pentose reference sequence, this reaction occurs once.",
    },
    {
      id: 7,
      phase: "nonoxidative",
      name: "Three-carbon transfer",
      compartment: "cytosol",
      substrates: [
        { id: "sedoheptulose-7-phosphate", amount: 1 },
        { id: "glyceraldehyde-3-phosphate", amount: 1 },
      ],
      enzymeId: "transaldolase",
      reactants: [],
      products: [
        { id: "fructose-6-phosphate", amount: 1 },
        { id: "erythrose-4-phosphate", amount: 1 },
      ],
      cofactors: [],
      reversible: true,
      note: "Transfers a three-carbon unit from sedoheptulose 7-phosphate to glyceraldehyde 3-phosphate.",
    },
    {
      id: 8,
      phase: "nonoxidative",
      name: "Second two-carbon transfer",
      compartment: "cytosol",
      substrates: [
        { id: "xylulose-5-phosphate", amount: 1 },
        { id: "erythrose-4-phosphate", amount: 1 },
      ],
      enzymeId: "transketolase",
      reactants: [],
      products: [
        { id: "fructose-6-phosphate", amount: 1 },
        { id: "glyceraldehyde-3-phosphate", amount: 1 },
      ],
      cofactors: [
        {
          name: "Thiamine pyrophosphate (TPP)",
          role: "Temporarily carries the two-carbon unit during transfer.",
        },
        { name: "Mg2+", role: "Supports TPP-dependent catalysis." },
      ],
      reversible: true,
      note: "Transfers a two-carbon unit from the second xylulose 5-phosphate to erythrose 4-phosphate.",
    },
  ],

  // 5. BRANCH POINTS: explicit graph relationships for rendering
  branchPoints: [
    {
      id: "ribulose-5-phosphate-fate",
      metaboliteId: "ribulose-5-phosphate",
      type: "alternative-fates",
      outgoingStepIds: [4, 5],
      description:
        "Ribulose 5-phosphate can undergo either isomerization to ribose 5-phosphate or epimerization to xylulose 5-phosphate. These are separate, competing fates rather than consecutive reactions.",
      branches: [
        { stepId: 4, productId: "ribose-5-phosphate", purpose: "Nucleotide synthesis" },
        { stepId: 5, productId: "xylulose-5-phosphate", purpose: "Nonoxidative rearrangements" },
      ],
      referenceAllocation: {
        totalRu5P: 3,
        ribose5Phosphate: 1,
        xylulose5Phosphate: 2,
        note: "A common stoichiometric combination for the nonoxidative conversion of three pentose phosphates into two fructose 6-phosphate and one glyceraldehyde 3-phosphate.",
      },
    },
  ],

  // 6. PATHWAY EXITS: products can leave the pathway for other cellular processes
  exits: [
    {
      id: "ribose-for-nucleotides",
      metaboliteId: "ribose-5-phosphate",
      destination: "nucleotide-synthesis",
      description:
        "Ribose 5-phosphate is used to produce phosphoribosyl pyrophosphate (PRPP), a precursor for nucleotide synthesis.",
    },
    {
      id: "fructose-to-glycolysis",
      metaboliteId: "fructose-6-phosphate",
      destination: "glycolysis",
      description: "Fructose 6-phosphate can re-enter glycolysis or be used in gluconeogenesis.",
    },
    {
      id: "g3p-to-glycolysis",
      metaboliteId: "glyceraldehyde-3-phosphate",
      destination: "glycolysis",
      description: "Glyceraldehyde 3-phosphate can re-enter glycolysis or be recycled by gluconeogenesis.",
    },
  ],
};
