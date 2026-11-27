import { existsSync } from "node:fs";
import path from "node:path";
import { links } from "@/data/portfolio";

/** Server-only: true when the resume PDF exists in /public at build time. */
export function isResumeAvailable(): boolean {
  return existsSync(path.join(process.cwd(), "public", links.resumePath));
}

export function resumeHref(): string {
  return `/${links.resumePath}`;
}
