import { createDefaultDocument } from "../core/defaults/create-default-document";

export interface EditorStoreState {
  document: ReturnType<typeof createDefaultDocument>;
  selectedNodeId: string | null;
}

export const initialEditorStoreState: EditorStoreState = {
  document: createDefaultDocument(),
  selectedNodeId: null,
};
