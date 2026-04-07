export type BrandSettings = {
  productName: string;
  tagline: string;
  accentHex: string;
};

export type TimerMode = "hard" | "soft" | "hidden";
export type AccessLevel = "free" | "premium";

export type ScenarioNodeOption = {
  id: string;
  labelVariants: string[];
  baseEffects: Partial<ScenarioState>;
  nextNode: string;
  weight: number;
  minPanic?: number;
  requiresTools?: string[];
};

export type ScenarioNodeTemplate = {
  id: string;
  speaker: "system" | "narrator" | "command";
  narrativeVariants: string[];
  timerSeconds: number;
  optionPool: ScenarioNodeOption[];
  hesitationEffect: Partial<ScenarioState>;
  hesitationText: string;
};

export type ScenarioTemplate = {
  id: string;
  title: string;
  category: string;
  difficulty: "low" | "medium" | "high" | "extreme";
  description: string;
  visualTheme: string;
  timerMode: TimerMode;
  accessLevel: AccessLevel;
  estimatedDuration: number;
  baseSurvivalRate: number;
  stateVariablesUsed: (keyof ScenarioState)[];
  variationHooks: string[];
  possibleEndings: string[];
  nodeTemplates: ScenarioNodeTemplate[];
};

export type ScenarioState = {
  health: number;
  injuryLevel: number;
  panicLevel: number;
  stamina: number;
  exposure: number;
  shelterQuality: number;
  familyStatus: number;
  companionCount: number;
  resources: number;
  water: number;
  tools: string[];
  communication: number;
  visibility: number;
  noise: number;
  threatDistance: number;
  timeRemaining: number;
  oxygen: number;
  survivalScore: number;
  realismScore: number;
};

export type ScenarioRun = {
  runId: string;
  scenarioId: string;
  currentNodeId: string;
  state: ScenarioState;
  timeline: string[];
  outcome?: string;
};
