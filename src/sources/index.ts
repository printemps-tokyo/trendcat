import type { Source } from "../types.js";
import { hackernews } from "./hackernews.js";
import { lobsters } from "./lobsters.js";
import { wikipedia } from "./wikipedia.js";
import { hatena } from "./hatena.js";
import { googlenews } from "./googlenews.js";

/** Every built-in source, in display order. */
export const ALL_SOURCES: Source[] = [hackernews, lobsters, wikipedia, hatena, googlenews];

/** Sources that used to exist, with the reason they were removed. Asking for
 * one gives that reason instead of a bare "unknown source". */
export const REMOVED_SOURCES: Readonly<Record<string, string>> = {
  reddit: "Reddit stopped serving RSS feeds on 2026-11-13 and has no public replacement",
};

/** Look up sources by id, preserving the given order and erroring on unknowns. */
export function selectSources(ids: string[]): Source[] {
  return ids.map((id) => {
    const source = ALL_SOURCES.find((s) => s.id === id);
    if (!source) {
      const removed = Object.hasOwn(REMOVED_SOURCES, id) ? REMOVED_SOURCES[id] : undefined;
      if (removed) {
        throw new Error(`source "${id}" was removed in 0.2.0: ${removed}`);
      }
      throw new Error(`unknown source "${id}" (available: ${ALL_SOURCES.map((s) => s.id).join(", ")})`);
    }
    return source;
  });
}

export { hackernews, lobsters, wikipedia, hatena, googlenews };
