import type { PersonnelDefinition, PersonnelId } from "../types";

export const PERSONNEL: PersonnelDefinition[] = [
  { id: "researchAssistants", name: "Research Assistants", singular: "Research Assistant", description: "Handle routine derivations and produce a steady trickle of Insight.", baseCost: 250, costScale: 1.18, baseProduction: 2, unlockNode: "precalculus" },
  { id: "graduateStudents", name: "Graduate Students", singular: "Graduate Student", description: "Work long hours turning open questions into publishable gains.", baseCost: 5000, costScale: 1.2, baseProduction: 18, unlockNode: "calculus2" },
  { id: "postdocs", name: "Postdocs", singular: "Postdoc", description: "Push specialized research fronts with remarkable efficiency.", baseCost: 90000, costScale: 1.22, baseProduction: 180, unlockNode: "realAnalysis" },
  { id: "professors", name: "Professors", singular: "Professor", description: "Lead programs that multiply every research effort.", baseCost: 1800000, costScale: 1.24, baseProduction: 2200, unlockNode: "topology" },
  { id: "researchInstitutes", name: "Research Institutes", singular: "Research Institute", description: "Automate purchases and continuously optimize the entire operation.", baseCost: 60000000, costScale: 1.3, baseProduction: 40000, unlockNode: "functionalAnalysis" },
];

export const PERSONNEL_BY_ID = Object.fromEntries(
  PERSONNEL.map((personnel) => [personnel.id, personnel]),
) as Record<PersonnelId, PersonnelDefinition>;
