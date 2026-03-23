export function saveDocument(raw: string) {
  localStorage.setItem('fluttercraft.document', raw);
}

export function loadDocument(): string | null {
  return localStorage.getItem('fluttercraft.document');
}
