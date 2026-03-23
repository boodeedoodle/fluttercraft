import type { ScreenDocument } from "../core/schema/document-schema";

export function serializeDocument(document: ScreenDocument) {
  return JSON.stringify(document, null, 2);
}

export function parseDocument(raw: string): ScreenDocument {
  return JSON.parse(raw) as ScreenDocument;
}
