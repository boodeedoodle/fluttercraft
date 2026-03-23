import type { ScreenDocument } from '../core/schema/document-schema';

export function serializeDocument(document: ScreenDocument): string {
  return JSON.stringify(document, null, 2);
}

export function parseDocument(raw: string): ScreenDocument {
  const parsed = JSON.parse(raw);
  // Basic validation
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid document format');
  }
  if (!parsed.screen || typeof parsed.screen !== 'object') {
    throw new Error('Missing screen property');
  }
  if (!parsed.screen.root) {
    throw new Error('Missing root widget');
  }
  return parsed as ScreenDocument;
}
