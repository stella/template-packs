import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

// Last revision with the embedded v1 manifest writer used by these packs.
export const revision = "05ce1722a9916290a38cf33e353d3fa0e8382297";
const checkout = resolve(import.meta.dir, "../../../stella-v1");

export function assertCheckout(directory: string) {
  const head = spawnSync("git", ["-C", directory, "rev-parse", "HEAD"], { encoding: "utf8" });
  if (head.status !== 0 || head.stdout?.trim() !== revision) {
    throw new Error(`Expected stella/stella at ${revision} in ${directory}. See scripts/convert/README.md.`);
  }
}

export async function loadStella() {
  assertCheckout(checkout);
  // Resolve only after the checkout check, so a missing writer gets a useful error.
  return import("./stella-v1");
}
