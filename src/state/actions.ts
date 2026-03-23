import type { EditorStoreState } from "./editor-store";

export function selectNode(state: EditorStoreState, nodeId: string | null): EditorStoreState {
  return {
    ...state,
    selectedNodeId: nodeId,
  };
}
