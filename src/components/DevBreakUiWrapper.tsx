"use client";

import { useState, useSyncExternalStore } from "react";
import {
  EMPTY_RESULTS_CONTENT,
  SITE_CONTENT,
  WORST_CASE_CONTENT,
  type SiteContent,
} from "@/data/content";
import { ApnaFormulaPage } from "./ApnaFormulaPage";

type DatasetMode = "demo" | "worst" | "empty";

function subscribeQuery(callback: () => void) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function getQueryMode(): DatasetMode | null {
  if (typeof window === "undefined") return null;
  const param = new URLSearchParams(window.location.search).get("data");
  if (param === "worst" || param === "empty" || param === "demo") return param;
  return null;
}

export function DevBreakUiWrapper() {
  const urlMode = useSyncExternalStore(
    subscribeQuery,
    getQueryMode,
    () => null
  );
  const [overrideMode, setOverrideMode] = useState<DatasetMode | null>(null);

  const activeMode: DatasetMode = overrideMode ?? urlMode ?? "demo";
  const showToggle = process.env.NODE_ENV === "development" && urlMode !== null;

  let activeContent: SiteContent = SITE_CONTENT;
  if (activeMode === "worst") activeContent = WORST_CASE_CONTENT;
  else if (activeMode === "empty") activeContent = EMPTY_RESULTS_CONTENT;

  function selectMode(next: DatasetMode) {
    setOverrideMode(next);
    const url = new URL(window.location.href);
    url.searchParams.set("data", next);
    window.history.replaceState({}, "", url.toString());
  }

  return (
    <>
      <ApnaFormulaPage content={activeContent} />
      {showToggle && (
        <div
          role="region"
          aria-label="Break-UI fixture switcher"
          className="fixed bottom-16 md:bottom-4 left-1/2 -translate-x-1/2 z-50 rounded-full bg-neutral-900/95 border border-white/20 p-1 shadow-xl flex items-center gap-1 text-xs font-sans text-white"
        >
          {(["demo", "worst", "empty"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => selectMode(mode)}
              className={`px-3 py-1.5 rounded-full capitalize transition-colors ${
                activeMode === mode
                  ? "bg-white text-neutral-950 font-semibold"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              {mode === "demo"
                ? "Demo data"
                : mode === "worst"
                ? "Worst case"
                : "Empty"}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
