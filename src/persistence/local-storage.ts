const STORAGE_KEY = "fluttercraft.document";

export function saveDocument(raw: string) {
  localStorage.setItem(STORAGE_KEY, raw);
}

export function loadDocument() {
  return localStorage.getItem(STORAGE_KEY);
}
