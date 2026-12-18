import lessonsJson from "./lessons.json";
import termsJson from "./terms.json";
import scientistsJson from "./scientists.json";
import researchJson from "./research.json";
import simulationsJson from "./simulations.json";
import anatomyJson from "./anatomy.json";
import graphJson from "./knowledgeGraph.json";
import type {
  AnatomySystem,
  KnowledgeGraph,
  Lesson,
  ResearchItem,
  Scientist,
  Simulation,
  Term,
} from "./types";

export const lessons = lessonsJson as Lesson[];
export const terms = termsJson as Term[];
export const scientists = scientistsJson as Scientist[];
export const research = researchJson as ResearchItem[];
export const simulations = simulationsJson as Simulation[];
export const anatomySystems = anatomyJson as AnatomySystem[];
export const knowledgeGraph = graphJson as KnowledgeGraph;