export type EvidenceLevel =
  | "established"
  | "preclinical"
  | "human"
  | "uncertain"
  | "speculative";

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface Lesson {
  slug: string;
  title: string;
  level: string;
  duration: string;
  evidence: EvidenceLevel;
  summary: string;
  simple: string;
  theory: { heading: string; body: string }[];
  diagram: { kind: string; title: string; caption: string };
  example: string;
  references: string[];
  quiz: QuizQuestion[];
}

export interface Term {
  slug: string;
  term: string;
  category: string;
  definition: string;
  explanation: string;
  applications: string[];
  related: string[];
  references: string[];
  evidence: EvidenceLevel;
}

export interface Scientist {
  slug: string;
  name: string;
  birth: string;
  death: string | null;
  nationality: string;
  field: string;
  summary: string;
  bio: string;
  discoveries: string[];
  publications: string[];
  timeline: { year: string; event: string }[];
  whyMatters: string;
  evidence: EvidenceLevel;
}

export interface ResearchItem {
  slug: string;
  title: string;
  topic: string;
  evidence: EvidenceLevel;
  summary: string;
  whatKnown: string;
  whatUncertain: string;
  watchFor: string;
  sources: string[];
}

export interface SimulationControl {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  unit: string;
}

export interface Simulation {
  slug: string;
  title: string;
  summary: string;
  kind: string;
  evidence: EvidenceLevel;
  controls: SimulationControl[];
  whatItShows: string;
  assumptions: string;
  limitations: string;
}

export interface AnatomySystem {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  overview: string;
  organs: { name: string; note: string }[];
  educatorNote: string;
}

export interface GraphNode {
  id: string;
  label: string;
  kind: string;
  group: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  label: string;
}

export interface KnowledgeGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}
export interface HistoryEvent {
  year: string;
  title: string;
  event: string;
  evidence: EvidenceLevel;
}

export interface LearningPath {
  slug: string;
  title: string;
  goal: string;
  level: string;
  lessons: string[];
}

export interface Institution {
  name: string;
  focus: string;
  country: string;
  url: string;
}
