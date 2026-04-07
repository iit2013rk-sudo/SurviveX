"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { applyDecision, generateStep, listScenarios, startRun } from "@/lib/scenario/engine";

export default function PlayPage() {
  const scenarios = useMemo(() => listScenarios(), []);
  const [run, setRun] = useState(() => startRun(scenarios[0].id));
  const step = generateStep(run);

  const choose = (id: string) => {
    setRun((prev) => applyDecision(prev, id, Math.floor(Math.random() * 14000)));
  };

  return (
    <div className="relative min-h-[78dvh] overflow-hidden rounded-3xl border border-white/10 bg-black p-4">
      <div className="absolute inset-0 bg-gradient-to-b from-red-950/20 via-black to-black" />
      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-frost/80">
          <span>{run.scenarioId}</span>
          <span className="rounded-full border border-ember/70 px-3 py-1 text-ember">{step.timerSeconds}s</span>
        </div>

        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
          <p className="text-sm text-ember">Transmission Feed</p>
          <p className="text-xl leading-relaxed">{step.narrative}</p>
        </motion.div>

        {run.outcome ? (
          <div className="panel p-4">
            <p className="text-sm text-frost/70">Outcome</p>
            <p className="text-3xl font-bold text-ember">{run.outcome}</p>
          </div>
        ) : (
          <div className="grid gap-3">
            {step.options.map((option) => (
              <button
                key={option.id}
                className="rounded-2xl border border-white/20 bg-white/5 px-4 py-4 text-left transition hover:border-ember/80 hover:bg-ember/10"
                onClick={() => choose(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
