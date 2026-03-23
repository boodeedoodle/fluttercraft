import type { EditorStoreState } from "./editor-store";

export function getSelectedNodeId(state: EditorStoreState) {
  return state.selectedNodeId;
}

export function getDocument(state: EditorStoreState) {
  return state.document;
}
