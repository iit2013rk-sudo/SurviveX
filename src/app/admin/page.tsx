"use client";

import { useState } from "react";

export default function AdminPage() {
  const [logs, setLogs] = useState<string[]>([]);

  const resetRankings = () => {
    const entry = `[${new Date().toISOString()}] All rankings reset by admin`;
    setLogs((prev) => [entry, ...prev]);
  };

  return (
    <div className="space-y-4">
      <div className="panel p-6">
        <h1 className="text-3xl font-bold">Admin Panel</h1>
        <p className="mt-2 text-frost/80">Manage scenarios, option pools, pricing, legal pages, feature flags, users, analytics, and rankings.</p>
        <button className="mt-4 rounded-xl bg-ember px-4 py-3 font-semibold" onClick={resetRankings}>
          Reset All Rankings
        </button>
      </div>
      <div className="panel p-6">
        <h2 className="mb-2 text-xl font-semibold">Audit log</h2>
        {logs.length === 0 ? <p className="text-frost/70">No reset action yet.</p> : logs.map((log) => <p key={log}>{log}</p>)}
      </div>
    </div>
  );
}
