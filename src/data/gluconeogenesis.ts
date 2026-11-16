// ==========================================
// GLUCONEOGENESIS DATA
// ==========================================

export const gluconeogenesis = {
  id: "gluconeogenesis",
  name: "Gluconeogenesis",
  shortName: "Gluconeogenesis",

  summary:
    "A metabolic pathway that synthesizes glucose from non-carbohydrate precursors, primarily in the liver and kidney, during fasting. It bypasses the three irreversible reactions of glycolysis using four distinct bypass reactions.",

  location: ["Mitochondrial matrix", "Cytosol", "Endoplasmic reticulum"],

  totals: {
    pyruvateConsumed: 2,
    glucoseProduced: 1,
    atpConsumed: 4,
    gtpConsumed: 2,
    nadhConsumed: 2,
    energyEquivalentConsumed: 6,
  },

  // 1. METABOLITES: main carbon-containing intermediates
  metabolites: [
    {
      id: "pyruvate",
      name: "Pyruvate",
      shortName: "Pyruvate",
      carbonCount: 3,
      svg: "/assets/glycolysis/pyruvate.svg",
      description:
        "A three-carbon molecule that serves as a starting precursor for gluconeogenesis.",
    },
    {
      id: "oxaloacetate",
      name: "Oxaloacetate",
      shortName: "OAA",
      carbonCount: 4,
      svg: "/assets/gluconeogenesis/oxaloacetate.svg",
      description:
        "A four-carbon intermediate formed by carboxylating pyruvate. It cannot directly cross the inner mitochondrial membrane.",
    },
    {
      id: "malate",
      name: "Malate",
      shortName: "Malate",
      carbonCount: 4,
      svg: "/assets/gluconeogenesis/malate.svg",
      description:
        "A four-carbon intermediate that can cross the inner mitochondrial membrane and transport reducing equivalents into the cytosol.",
    },
    {
      id: "phosphoenolpyruvate",
      name: "Phosphoenolpyruvate",
      shortName: "PEP",
      carbonCount: 3,
      svg: "/assets/glycolysis/phosphoenolpyruvate.svg",
      description: "A high-energy three-carbon intermediate formed from oxaloacetate using GTP.",
    },
    {
      id: "2-phosphoglycerate",
      name: "2-Phosphoglycerate",
      shortName: "2-PG",
      carbonCount: 3,
      svg: "/assets/glycolysis/2-phosphoglycerate.svg",
      description: "A three-carbon intermediate formed when PEP is hydrated by enolase.",
    },
    {
      id: "3-phosphoglycerate",
      name: "3-Phosphoglycerate",
      shortName: "3-PG",
      carbonCount: 3,
      svg: "/assets/glycolysis/3-phosphoglycerate.svg",
      description:
        "A three-carbon intermediate formed by shifting the phosphate group from carbon 2 to carbon 3.",
    },
    {
      id: "1-3-bisphosphoglycerate",
      name: "1,3-Bisphosphoglycerate",
      shortName: "1,3-BPG",
      carbonCount: 3,
      svg: "/assets/glycolysis/1-3-bisphosphoglycerate.svg",
      description: "A high-energy three-carbon intermediate formed using ATP during gluconeogenesis.",
    },
    {
      id: "glyceraldehyde-3-phosphate",
      name: "Glyceraldehyde 3-phosphate",
      shortName: "G3P",
      carbonCount: 3,
      svg: "/assets/glycolysis/glyceraldehyde-3-phosphate.svg",
      description:
        "A three-carbon sugar phosphate that can be condensed with DHAP to form a six-carbon sugar.",
    },
    {
      id: "dihydroxyacetone-phosphate",
      name: "Dihydroxyacetone phosphate",
      shortName: "DHAP",
      carbonCount: 3,
      svg: "/assets/glycolysis/dihydroxyacetone-phosphate.svg",
      description:
        "A three-carbon ketose phosphate formed by isomerizing glyceraldehyde 3-phosphate.",
    },
    {
      id: "fructose-1-6-bisphosphate",
      name: "Fructose 1,6-bisphosphate",
      shortName: "F1,6BP",
      carbonCount: 6,
      svg: "/assets/glycolysis/fructose-1-6-bisphosphate.svg",
      description:
        "A six-carbon sugar formed by combining G3P and DHAP. It undergoes hydrolysis to bypass the irreversible PFK-1 reaction.",
    },
    {
      id: "fructose-6-phosphate",
      name: "Fructose 6-phosphate",
      shortName: "F6P",
      carbonCount: 6,
      svg: "/assets/glycolysis/fructose-6-phosphate.svg",
      description:
        "A six-carbon ketose phosphate formed by removing the phosphate at carbon 1 of fructose 1,6-bisphosphate.",
    },
    {
      id: "glucose-6-phosphate",
      name: "Glucose 6-phosphate",
      shortName: "G6P",
      carbonCount: 6,
      svg: "/assets/glycolysis/glucose-6-phosphate.svg",
      description:
        "A six-carbon sugar phosphate formed by isomerizing fructose 6-phosphate before the final dephosphorylation.",
    },
    {
      id: "glucose",
      name: "Glucose",
      shortName: "Glucose",
      carbonCount: 6,
      svg: "/assets/glycolysis/glucose.svg",
      description:
        "The six-carbon end product of gluconeogenesis, which can be released into the bloodstream.",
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
      description: "Provides energy and phosphoryl groups for gluconeogenic reactions.",
    },
    {
      id: "adp",
      name: "Adenosine diphosphate",
      shortName: "ADP",
      type: "energy-carrier",
      svg: "/assets/glycolysis/adp.svg",
      description: "Produced when ATP is consumed during gluconeogenesis.",
    },
    {
      id: "gtp",
      name: "Guanosine triphosphate",
      shortName: "GTP",
      type: "energy-carrier",
      svg: "/assets/gluconeogenesis/gtp.svg",
      description: "Provides energy for the conversion of oxaloacetate into phosphoenolpyruvate.",
    },
    {
      id: "gdp",
      name: "Guanosine diphosphate",
      shortName: "GDP",
      type: "energy-carrier",
      svg: "/assets/gluconeogenesis/gdp.svg",
      description: "Produced when GTP is used by phosphoenolpyruvate carboxykinase.",
    },
    {
      id: "nad-plus",
      name: "Nicotinamide adenine dinucleotide (oxidized)",
      shortName: "NAD+",
      type: "electron-carrier",
      svg: "/assets/glycolysis/nad-plus.svg",
      description: "Accepts electrons when malate is oxidized back into oxaloacetate in the cytosol.",
    },
    {
      id: "nadh",
      name: "Nicotinamide adenine dinucleotide (reduced)",
      shortName: "NADH",
      type: "electron-carrier",
      svg: "/assets/glycolysis/nadh.svg",
      description:
        "Provides reducing power during the conversion of 1,3-bisphosphoglycerate into glyceraldehyde 3-phosphate.",
    },
    {
      id: "inorganic-phosphate",
      name: "Inorganic phosphate",
      shortName: "Pi",
      type: "molecule",
      svg: "/assets/glycolysis/inorganic-phosphate.svg",
      description:
        "Released during hydrolysis reactions and incorporated during phosphorylation reactions.",
    },
    {
      id: "water",
      name: "Water",
      shortName: "H2O",
      type: "molecule",
      svg: "/assets/glycolysis/water.svg",
      description: "Participates in hydration and hydrolysis reactions throughout gluconeogenesis.",
    },
    {
      id: "proton",
      name: "Proton",
      shortName: "H+",
      type: "molecule",
      svg: "/assets/glycolysis/proton.svg",
      description: "Participates in proton balance during redox and other metabolic reactions.",
    },
    {
      id: "bicarbonate",
      name: "Bicarbonate",
      shortName: "HCO3-",
      type: "substrate",
      svg: "/assets/gluconeogenesis/bicarbonate.svg",
      description:
        "Provides the carbon dioxide equivalent used to carboxylate pyruvate into oxaloacetate.",
    },
    {
      id: "carbon-dioxide",
      name: "Carbon dioxide",
      shortName: "CO2",
      type: "product",
      svg: "/assets/gluconeogenesis/carbon-dioxide.svg",
      description: "Released when oxaloacetate is converted into phosphoenolpyruvate.",
    },
    {
      id: "acetyl-coa",
      name: "Acetyl coenzyme A",
      shortName: "Acetyl-CoA",
      type: "regulator",
      svg: "/assets/gluconeogenesis/acetyl-coa.svg",
      description:
        "An allosteric activator of pyruvate carboxylase that signals sufficient mitochondrial acetyl-CoA availability.",
    },
  ],

  // 3. ENZYMES
  enzymes: [
    {
      id: "pyruvate-carboxylase",
      name: "Pyruvate carboxylase",
      shortName: "Pyruvate carboxylase",
      description:
        "Uses ATP and biotin to add a carboxyl group from bicarbonate to pyruvate, producing oxaloacetate. It is located in the mitochondrial matrix and is allosterically activated by acetyl-CoA.",
    },
    {
      id: "malate-dehydrogenase",
      name: "Malate dehydrogenase",
      shortName: "MDH",
      description:
        "Reversibly converts oxaloacetate into malate using NADH, or oxidizes malate back into oxaloacetate using NAD+. Its mitochondrial and cytosolic forms help transport carbon and reducing equivalents between compartments.",
    },
    {
      id: "phosphoenolpyruvate-carboxykinase",
      name: "Phosphoenolpyruvate carboxykinase (PEPCK)",
      shortName: "PEPCK",
      description:
        "Uses GTP to convert oxaloacetate into phosphoenolpyruvate while releasing CO2. It can be located in the cytosol or mitochondria, depending on the tissue and isoform.",
    },
    {
      id: "enolase",
      name: "Enolase",
      shortName: "Enolase",
      description:
        "Reverses the glycolytic dehydration reaction by adding water to phosphoenolpyruvate, producing 2-phosphoglycerate.",
    },
    {
      id: "phosphoglycerate-mutase",
      name: "Phosphoglycerate mutase",
      shortName: "PGM",
      description:
        "Reversibly shifts the phosphate group from carbon 2 of 2-phosphoglycerate to carbon 3, producing 3-phosphoglycerate.",
    },
    {
      id: "phosphoglycerate-kinase",
      name: "Phosphoglycerate kinase",
      shortName: "PGK",
      description:
        "Uses ATP to transfer a phosphate group to 3-phosphoglycerate, producing the high-energy intermediate 1,3-bisphosphoglycerate.",
    },
    {
      id: "glyceraldehyde-3-phosphate-dehydrogenase",
      name: "Glyceraldehyde 3-phosphate dehydrogenase",
      shortName: "GAPDH",
      description:
        "Reverses the glycolytic oxidation reaction by using NADH to reduce 1,3-bisphosphoglycerate into glyceraldehyde 3-phosphate, releasing inorganic phosphate.",
    },
    {
      id: "triose-phosphate-isomerase",
      name: "Triose phosphate isomerase",
      shortName: "TPI",
      description:
        "Reversibly converts glyceraldehyde 3-phosphate into dihydroxyacetone phosphate, allowing the two three-carbon molecules to combine into a six-carbon sugar.",
    },
    {
      id: "aldolase",
      name: "Aldolase",
      shortName: "Aldolase",
      description:
        "Combines dihydroxyacetone phosphate and glyceraldehyde 3-phosphate through an aldol condensation reaction, producing fructose 1,6-bisphosphate.",
    },
    {
      id: "fructose-1-6-bisphosphatase",
      name: "Fructose 1,6-bisphosphatase",
      shortName: "FBPase-1",
      description:
        "Hydrolyzes the phosphate at carbon 1 of fructose 1,6-bisphosphate, producing fructose 6-phosphate and inorganic phosphate. This bypasses the irreversible PFK-1 reaction and is a major regulatory step.",
    },
    {
      id: "phosphoglucose-isomerase",
      name: "Phosphoglucose isomerase",
      shortName: "PGI",
      description:
        "Reversibly converts fructose 6-phosphate into glucose 6-phosphate by rearranging the sugar from a ketose to an aldose.",
    },
    {
      id: "glucose-6-phosphatase",
      name: "Glucose 6-phosphatase",
      shortName: "G6Pase",
      description:
        "Hydrolyzes glucose 6-phosphate into free glucose and inorganic phosphate in the endoplasmic reticulum. This allows glucose to be released from the liver and kidney into the bloodstream.",
    },
  ],

  // 4. REACTION STEPS: quantities are expressed per glucose produced
  steps: [
    {
      id: 1,
      phase: "bypass",
      name: "Pyruvate carboxylation",
      compartment: "mitochondrial-matrix",
      substrates: [{ id: "pyruvate", amount: 2 }],
      enzymeId: "pyruvate-carboxylase",
      reactants: [
        { id: "atp", amount: 2 },
        { id: "bicarbonate", amount: 2 },
      ],
      products: [
        { id: "oxaloacetate", amount: 2 },
        { id: "adp", amount: 2 },
        { id: "inorganic-phosphate", amount: 2 },
      ],
      byproducts: [],
      cofactors: [
        { name: "Biotin", role: "Temporarily carries activated CO2 during carboxylation." },
        { name: "Mg2+", role: "Supports ATP-dependent catalysis." },
        { id: "acetyl-coa", role: "Allosterically activates pyruvate carboxylase.", consumed: false },
      ],
      reversible: false,
      perGlucose: 2,
    },
    {
      id: 2,
      phase: "transport",
      name: "Oxaloacetate conversion to malate",
      compartment: "mitochondrial-matrix",
      substrates: [{ id: "oxaloacetate", amount: 2 }],
      enzymeId: "malate-dehydrogenase",
      reactants: [
        { id: "nadh", amount: 2 },
        { id: "proton", amount: 2 },
      ],
      products: [
        { id: "malate", amount: 2 },
        { id: "nad-plus", amount: 2 },
      ],
      byproducts: [],
      cofactors: [],
      reversible: true,
      perGlucose: 2,
      note: "One common route for transporting oxaloacetate equivalents out of the mitochondrion. This also transfers reducing equivalents to the cytosol.",
    },
    {
      id: 3,
      phase: "transport",
      name: "Malate oxidation",
      compartment: "cytosol",
      substrates: [{ id: "malate", amount: 2 }],
      enzymeId: "malate-dehydrogenase",
      reactants: [{ id: "nad-plus", amount: 2 }],
      products: [
        { id: "oxaloacetate", amount: 2 },
        { id: "nadh", amount: 2 },
        { id: "proton", amount: 2 },
      ],
      byproducts: [],
      cofactors: [],
      reversible: true,
      perGlucose: 2,
      note: "Regenerates cytosolic oxaloacetate and produces NADH needed for gluconeogenesis.",
    },
    {
      id: 4,
      phase: "bypass",
      name: "Oxaloacetate conversion to PEP",
      compartment: "cytosol",
      substrates: [{ id: "oxaloacetate", amount: 2 }],
      enzymeId: "phosphoenolpyruvate-carboxykinase",
      reactants: [{ id: "gtp", amount: 2 }],
      products: [
        { id: "phosphoenolpyruvate", amount: 2 },
        { id: "gdp", amount: 2 },
        { id: "carbon-dioxide", amount: 2 },
      ],
      byproducts: [],
      cofactors: [{ name: "Mg2+ or Mn2+", role: "Supports nucleotide binding and catalysis." }],
      reversible: false,
      perGlucose: 2,
      note: "PEPCK can also operate in the mitochondrial matrix. In that route, PEP is exported instead of transporting oxaloacetate equivalents as malate.",
    },
    {
      id: 5,
      phase: "reversal",
      name: "PEP hydration",
      compartment: "cytosol",
      substrates: [{ id: "phosphoenolpyruvate", amount: 2 }],
      enzymeId: "enolase",
      reactants: [{ id: "water", amount: 2 }],
      products: [{ id: "2-phosphoglycerate", amount: 2 }],
      byproducts: [],
      cofactors: [{ name: "Mg2+", role: "Stabilizes reaction intermediates." }],
      reversible: true,
      perGlucose: 2,
    },
    {
      id: 6,
      phase: "reversal",
      name: "Phosphate rearrangement",
      compartment: "cytosol",
      substrates: [{ id: "2-phosphoglycerate", amount: 2 }],
      enzymeId: "phosphoglycerate-mutase",
      reactants: [],
      products: [{ id: "3-phosphoglycerate", amount: 2 }],
      byproducts: [],
      cofactors: [
        {
          name: "2,3-bisphosphoglycerate",
          role: "Participates in the catalytic phosphohistidine mechanism of the common mammalian enzyme.",
        },
      ],
      reversible: true,
      perGlucose: 2,
    },
    {
      id: 7,
      phase: "reversal",
      name: "ATP-dependent phosphorylation",
      compartment: "cytosol",
      substrates: [{ id: "3-phosphoglycerate", amount: 2 }],
      enzymeId: "phosphoglycerate-kinase",
      reactants: [{ id: "atp", amount: 2 }],
      products: [
        { id: "1-3-bisphosphoglycerate", amount: 2 },
        { id: "adp", amount: 2 },
      ],
      byproducts: [],
      cofactors: [{ name: "Mg2+", role: "Coordinates ATP during phosphoryl transfer." }],
      reversible: true,
      perGlucose: 2,
    },
    {
      id: 8,
      phase: "reversal",
      name: "Reduction of 1,3-BPG",
      compartment: "cytosol",
      substrates: [{ id: "1-3-bisphosphoglycerate", amount: 2 }],
      enzymeId: "glyceraldehyde-3-phosphate-dehydrogenase",
      reactants: [
        { id: "nadh", amount: 2 },
        { id: "proton", amount: 2 },
      ],
      products: [{ id: "glyceraldehyde-3-phosphate", amount: 2 }],
      byproducts: [
        { id: "inorganic-phosphate", amount: 2 },
        { id: "nad-plus", amount: 2 },
      ],
      cofactors: [],
      reversible: true,
      perGlucose: 2,
    },
    {
      id: 9,
      phase: "reversal",
      name: "Triose phosphate isomerization",
      compartment: "cytosol",
      substrates: [{ id: "glyceraldehyde-3-phosphate", amount: 1 }],
      enzymeId: "triose-phosphate-isomerase",
      reactants: [],
      products: [{ id: "dihydroxyacetone-phosphate", amount: 1 }],
      byproducts: [],
      cofactors: [],
      reversible: true,
      perGlucose: 1,
      note: "One of the two G3P molecules is converted into DHAP. The other remains G3P for the subsequent aldolase reaction.",
    },
    {
      id: 10,
      phase: "reversal",
      name: "Formation of fructose 1,6-bisphosphate",
      compartment: "cytosol",
      substrates: [
        { id: "glyceraldehyde-3-phosphate", amount: 1 },
        { id: "dihydroxyacetone-phosphate", amount: 1 },
      ],
      enzymeId: "aldolase",
      reactants: [],
      products: [{ id: "fructose-1-6-bisphosphate", amount: 1 }],
      byproducts: [],
      cofactors: [],
      reversible: true,
      perGlucose: 1,
      note: "Combines the two three-carbon triose phosphates into one six-carbon fructose 1,6-bisphosphate molecule.",
    },
    {
      id: 11,
      phase: "bypass",
      name: "Fructose 1,6-bisphosphate hydrolysis",
      compartment: "cytosol",
      substrates: [{ id: "fructose-1-6-bisphosphate", amount: 1 }],
      enzymeId: "fructose-1-6-bisphosphatase",
      reactants: [{ id: "water", amount: 1 }],
      products: [
        { id: "fructose-6-phosphate", amount: 1 },
        { id: "inorganic-phosphate", amount: 1 },
      ],
      byproducts: [],
      cofactors: [{ name: "Mg2+ or Mn2+", role: "Required divalent metal ion for catalysis." }],
      reversible: false,
      perGlucose: 1,
      note: "Bypasses the irreversible PFK-1 reaction. AMP and fructose 2,6-bisphosphate inhibit this enzyme.",
    },
    {
      id: 12,
      phase: "reversal",
      name: "Isomerization of fructose 6-phosphate",
      compartment: "cytosol",
      substrates: [{ id: "fructose-6-phosphate", amount: 1 }],
      enzymeId: "phosphoglucose-isomerase",
      reactants: [],
      products: [{ id: "glucose-6-phosphate", amount: 1 }],
      byproducts: [],
      cofactors: [],
      reversible: true,
      perGlucose: 1,
    },
    {
      id: 13,
      phase: "bypass",
      name: "Glucose 6-phosphate hydrolysis",
      compartment: "endoplasmic-reticulum",
      substrates: [{ id: "glucose-6-phosphate", amount: 1 }],
      enzymeId: "glucose-6-phosphatase",
      reactants: [{ id: "water", amount: 1 }],
      products: [
        { id: "glucose", amount: 1 },
        { id: "inorganic-phosphate", amount: 1 },
      ],
      byproducts: [],
      cofactors: [],
      reversible: false,
      perGlucose: 1,
      note: "The catalytic site faces the ER lumen. Glucose 6-phosphate must be transported into the ER for hydrolysis, after which glucose and phosphate are transported out.",
    },
  ],

  // 5. TRANSPORT ROUTES: alternative mitochondrial arrangements
  transportRoutes: [
    {
      id: "malate-shuttle",
      name: "Malate shuttle route",
      description:
        "Mitochondrial oxaloacetate is reduced to malate, which crosses into the cytosol. Cytosolic malate is then oxidized back into oxaloacetate, generating NADH for gluconeogenesis.",
      steps: [2, 3],
      preferredWhen: "Cytosolic NADH must be supplied through mitochondrial malate export.",
    },
    {
      id: "mitochondrial-pep-export",
      name: "Mitochondrial PEP export route",
      description:
        "Mitochondrial oxaloacetate is converted into PEP by mitochondrial PEPCK. PEP is then exported to the cytosol, avoiding the need to transport oxaloacetate as malate.",
      alternativeTo: [2, 3, 4],
      preferredWhen:
        "Mitochondrial PEPCK is used and sufficient cytosolic reducing equivalents are available from other metabolic sources.",
    },
  ],
};
