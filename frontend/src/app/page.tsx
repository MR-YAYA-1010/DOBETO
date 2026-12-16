"use client";

import { useState } from "react";

type Status = "idle" | "checking" | "connected" | "unavailable";

const messages: Record<Status, string> = {
  idle: "Check the connection to the DoBeto backend.",
  checking: "Checking connection...",
  connected: "Connected. FastAPI is responding successfully.",
  unavailable: "Connection failed. Check that the FastAPI server is running.",
};

export default function Home() {
  const [status, setStatus] = useState<Status>("idle");

  async function checkConnection() {
    setStatus("checking");

    try {
      const response = await fetch("/api/health", {
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      const data = await response.json();

      setStatus(
        response.ok && data?.status === "ok" ? "connected" : "unavailable",
      );
    } catch {
      setStatus("unavailable");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-6 text-slate-900">
      <section className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold">DoBeto</h1>
        <p className="mt-2 text-slate-600">Development connection check</p>

        <p role="status" aria-live="polite" className="mt-8 min-h-12">
          {messages[status]}
        </p>

        <button
          type="button"
          onClick={checkConnection}
          disabled={status === "checking"}
          className="mt-6 rounded-lg bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-wait disabled:opacity-60"
        >
          {status === "checking" ? "Checking..." : "Check connection"}
        </button>
      </section>
    </main>
  );
}
