import { deepStrictEqual, ok } from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

import { loadStella } from "./load-stella";

const { slimdom, manifestLib, discoverLib, richPatch, ooxml } = await loadStella();
const doc = slimdom.parseXmlDocument(
  `<w:p xmlns:w="${ooxml.W_NS}"><w:r><w:t>[Party]</w:t></w:r></w:p>`,
);
const paragraph = doc.documentElement;
ok(paragraph);
richPatch.replaceParagraphTextRanges(paragraph, [{ start: 0, end: 7, value: "{{party}}" }]);
deepStrictEqual(richPatch.paragraphSpanText(paragraph), "{{party}}");

const original = await readFile(
  resolve(import.meta.dir, "../../packs/general-legal/templates/mutual-nda/template.docx"),
);
const manifest = await manifestLib.readManifest(original);
ok(manifest && manifest.fields.length > 0);
const written = await manifestLib.writeManifest(original, manifest);
deepStrictEqual(await manifestLib.readManifest(written), manifest);
const discovered = await discoverLib.discoverTemplate(written);
deepStrictEqual(discovered.structureErrors, []);
deepStrictEqual(
  discovered.fields.map((field) => field.path).sort(),
  manifest.fields.map((field) => field.path).sort(),
);

const { fillTemplate } = await import("../../../stella-v1/apps/api/src/lib/docx/patch-template");
const values: Record<string, string> = {};
for (const field of manifest.fields) {
  values[field.path] = field.inputType === "date" ? "2026-01-01" : "Example";
}
const filled = await fillTemplate(written, values);
deepStrictEqual(filled.structureErrors, []);
deepStrictEqual(filled.unmatchedPlaceholders, []);
deepStrictEqual((await discoverLib.discoverTemplate(filled.buffer)).placeholders, []);
