import { expect, test } from "bun:test";
import { packDocx } from "./lib/docx-zip";
import { inspectDocx, MANIFEST_NS } from "./lib/packs";

test("DOCX repacking preserves parts, manifest fields and split placeholders", async () => {
  const parts = new Map([
    [
      "word/document.xml",
      new File(["<w:p><w:t>{{cl</w:t><w:t>ient}}</w:t></w:p>"], "document.xml"),
    ],
    [
      "word/header1.xml",
      new File(["<w:p><w:t>{{date}}</w:t></w:p>"], "header1.xml"),
    ],
    [
      "customXml/item1.xml",
      new File(
        [`<manifest xmlns="${MANIFEST_NS}"><field path="client"/></manifest>`],
        "item1.xml",
      ),
    ],
    [
      "word/media/image.png",
      new File([Uint8Array.of(0, 255, 128)], "image.png"),
    ],
  ]);
  const bytes = await packDocx(parts);
  expect(await inspectDocx(bytes)).toMatchObject({
    manifestFields: ["client"],
    placeholders: ["client", "date"],
  });
  const extracted = await new Bun.Archive(bytes, { format: "zip" }).files();
  expect(extracted.size).toBe(parts.size);
  for (const [name, file] of parts) {
    expect(await extracted.get(name)?.bytes()).toEqual(await file.bytes());
  }
});
