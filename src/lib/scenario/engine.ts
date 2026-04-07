import scenarios from "@/data/scenarios/scenarios.json";
import { ScenarioRun, ScenarioState, ScenarioTemplate } from "@/lib/types";

const templates = scenarios as ScenarioTemplate[];

export const defaultState = (): ScenarioState => ({
  health: 100,
  injuryLevel: 0,
  panicLevel: 35,
  stamina: 100,
  exposure: 15,
  shelterQuality: 50,
  familyStatus: 100,
  companionCount: 1,
  resources: 50,
  water: 50,
  tools: ["flashlight"],
  communication: 40,
  visibility: 50,
  noise: 20,
  threatDistance: 60,
  timeRemaining: 100,
  oxygen: 100,
  survivalScore: 50,
  realismScore: 50
});

const pick = <T,>(arr: T[], seed: number) => arr[Math.abs(seed) % arr.length];

const hash = (input: string) =>
  input.split("").reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 1000003, 7);

export const listScenarios = () => templates;

export const startRun = (scenarioId: string, userId = "guest"): ScenarioRun => {
  const template = templates.find((s) => s.id === scenarioId);
  if (!template) throw new Error("Scenario not found");
  const seed = hash(`${scenarioId}:${Date.now()}:${userId}`);
  const openingNode = template.nodeTemplates[0]?.id ?? "outcome";
  const state = defaultState();
  state.panicLevel += seed % 15;
  state.resources += (seed % 3) * 5;
  state.timeRemaining = 100 - (seed % 20);
  return {
    runId: `run_${seed}`,
    scenarioId,
    currentNodeId: openingNode,
    state,
    timeline: [`Variation seed ${seed}`]
  };
};

export const generateStep = (run: ScenarioRun) => {
  const template = templates.find((s) => s.id === run.scenarioId);
  if (!template) throw new Error("Scenario not found");
  const index = template.nodeTemplates.findIndex((node) => node.id === run.currentNodeId);
  const seed = hash(`${run.runId}:${run.currentNodeId}:${run.state.panicLevel}`);
  const narrative = `Node ${run.currentNodeId.toUpperCase()}: ${pick(
    [
      "Radio chatter collapses into static.",
      "A shockwave rattles nearby glass.",
      "Someone screams in the corridor.",
      "You smell burnt metal and dust."
    ],
    seed
  )}`;

  const options = [
    "Fortify and hold position",
    "Move to secondary shelter",
    "Signal and gather intel",
    "Rush for open route",
    "Protect family first"
  ]
    .sort((a, b) => hash(a + seed) - hash(b + seed))
    .slice(0, 4)
    .map((label, i) => ({ id: `opt_${i + 1}`, label }));

  return {
    stepIndex: index,
    timerSeconds: Math.max(6, 15 - (run.state.panicLevel % 5)),
    mode: template.timerMode,
    narrative,
    hesitationText: "You froze for too long. The threat gained ground.",
    options
  };
};

export const applyDecision = (run: ScenarioRun, optionId: string, elapsedMs: number): ScenarioRun => {
  const template = templates.find((s) => s.id === run.scenarioId);
  if (!template) throw new Error("Scenario not found");
  const next = { ...run, state: { ...run.state }, timeline: [...run.timeline] };

  const hesitation = elapsedMs > 12000;
  if (hesitation) {
    next.state.panicLevel += 12;
    next.state.survivalScore -= 10;
    next.timeline.push("Hesitation penalty applied.");
  }

  const aggressive = optionId === "opt_4";
  next.state.exposure += aggressive ? 16 : 6;
  next.state.shelterQuality += aggressive ? -8 : 5;
  next.state.familyStatus += optionId === "opt_5" ? 8 : -2;
  next.state.survivalScore += aggressive ? -3 : 4;
  next.state.realismScore += optionId === "opt_2" ? 7 : 2;
  next.state.timeRemaining -= 10;

  const currentIndex = template.nodeTemplates.findIndex((n) => n.id === run.currentNodeId);
  const isFinalNode = currentIndex >= template.nodeTemplates.length - 1 || next.state.health <= 0;
  if (isFinalNode) {
    const outcome = scoreOutcome(next.state);
    next.outcome = outcome;
    next.currentNodeId = "outcome";
    next.timeline.push(`Outcome: ${outcome}`);
    return next;
  }

  next.currentNodeId = template.nodeTemplates[currentIndex + 1].id;
  return next;
};

export const scoreOutcome = (state: ScenarioState): string => {
  const composite =
    state.survivalScore - state.panicLevel * 0.25 - state.injuryLevel * 0.4 + state.shelterQuality * 0.2 - state.exposure * 0.2;
  if (composite > 70) return "Survived";
  if (composite > 55) return "Survived with injuries";
  if (composite > 40) return "Critical condition";
  if (composite > 28) return "Technically safe but doomed later";
  return "Dead";
};
