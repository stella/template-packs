// Keep the converter on the same DOM implementation as the manifest writer.
export * as slimdom from "../../../stella-v1/apps/api/node_modules/slimdom";
export type { Element as XmlElement } from "../../../stella-v1/apps/api/node_modules/slimdom";
export type { FieldMeta, TemplateManifest } from "../../../stella-v1/apps/api/src/lib/docx/types";
export * as manifestLib from "../../../stella-v1/apps/api/src/lib/docx/template-manifest";
export * as discoverLib from "../../../stella-v1/apps/api/src/lib/docx/discover-template";
export * as richPatch from "../../../stella-v1/apps/api/src/lib/docx/rich-patch";
export * as ooxml from "../../../stella-v1/apps/api/src/lib/docx/ooxml";
