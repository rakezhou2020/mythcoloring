import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { execFileSync } from "node:child_process";

export default function config(phase: string): NextConfig {
  // Pages can invoke next build directly, without running npm lifecycle scripts.
  if (phase === PHASE_PRODUCTION_BUILD && !process.env.MYTH_CARDS_READY) {
    execFileSync(process.execPath, ["scripts/build-card-images.mjs"], { stdio: "inherit" });
    process.env.MYTH_CARDS_READY = "1";
  }
  return { output: "export", trailingSlash: true };
}
