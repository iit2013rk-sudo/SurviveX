import { NextResponse } from "next/server";
import { startRun } from "@/lib/scenario/engine";

export async function POST(req: Request) {
  const body = await req.json();
  const run = startRun(body.scenarioId, body.userId ?? "guest");
  return NextResponse.json(run);
}
