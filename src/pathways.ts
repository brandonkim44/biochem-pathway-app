import { buildFromData } from "./pathwayBuilder";
import { glycolysis } from "./data/glycolysis";
import { gluconeogenesis } from "./data/gluconeogenesis";
import { pentosePhosphatePathway } from "./data/pentosePhosphate";
import { tca } from "./data/tca";
import { oxphos, oxphosToPathwayData } from "./data/oxphos";
import type { Pathway } from "./types";

export type { Pathway, Term } from "./types";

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

const glycolysisBuilt = buildFromData(glycolysis);
const gluconeogenesisBuilt = buildFromData(gluconeogenesis);
const pppBuilt = buildFromData(pentosePhosphatePathway);
const tcaBuilt = buildFromData(tca);
const oxphosBuilt = buildFromData(oxphosToPathwayData(oxphos));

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
    id: gluconeogenesis.id,
    name: gluconeogenesis.name,
    shortName: gluconeogenesis.shortName,
    summary: gluconeogenesis.summary,
    terms: gluconeogenesisBuilt.terms,
    links: gluconeogenesisBuilt.links,
  },
  {
    id: pentosePhosphatePathway.id,
    name: pentosePhosphatePathway.name,
    shortName: pentosePhosphatePathway.shortName,
    summary: pentosePhosphatePathway.summary,
    terms: pppBuilt.terms,
    links: pppBuilt.links,
  },
  {
    id: tca.id,
    name: tca.name,
    shortName: tca.shortName,
    summary: tca.summary,
    terms: tcaBuilt.terms,
    links: tcaBuilt.links,
    ring: tca.cycle.isCyclic,
  },
  {
    id: oxphos.id,
    name: oxphos.name,
    shortName: oxphos.shortName,
    summary: oxphos.summary,
    terms: oxphosBuilt.terms,
    links: oxphosBuilt.links,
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
