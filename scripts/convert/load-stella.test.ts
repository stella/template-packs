import { expect, test } from "bun:test";
import { join } from "node:path";

import { assertCheckout, revision } from "./load-stella";

test("rejects an unrelated checkout or missing directory before loading DOCX modules", () => {
  expect(() => assertCheckout(import.meta.dir)).toThrow(revision);
  expect(() => assertCheckout(join(import.meta.dir, "absent-checkout"))).toThrow(revision);
});
