import { NextResponse } from "next/server";
import { applyDecision, generateStep } from "@/lib/scenario/engine";

export async function POST(req: Request) {
  const body = await req.json();
  const run = applyDecision(body.run, body.optionId, body.elapsedMs ?? 0);
  return NextResponse.json({ run, step: run.outcome ? null : generateStep(run) });
}
