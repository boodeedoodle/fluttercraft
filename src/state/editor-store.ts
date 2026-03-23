import { create } from 'zustand';
import { createDefaultDocument } from '../core/defaults/create-default-document';
import type { ScreenDocument, WidgetNode } from '../core/schema/document-schema';

interface EditorStore {
  document: ScreenDocument;
  selectedNodeId: string | null;
  setDocument: (doc: ScreenDocument) => void;
  selectNode: (nodeId: string | null) => void;
  updateNodeProps: (nodeId: string, props: Record<string, unknown>) => void;
  addNode: (parentId: string, node: WidgetNode) => void;
}

export const useEditorStore = create<EditorStore>((set) => ({
  document: createDefaultDocument(),
  selectedNodeId: null,
  setDocument: (doc) => set({ document: doc }),
  selectNode: (nodeId) => set({ selectedNodeId: nodeId }),
  updateNodeProps: (nodeId, newProps) =>
    set((state) => ({
      document: updateNodeInTree(state.document, nodeId, (node) => ({
        ...node,
        props: { ...node.props, ...newProps },
      })),
    })),
  addNode: (parentId, newNode) =>
    set((state) => ({
      document: addNodeToTree(state.document, parentId, newNode),
    })),
}));

function updateNodeInTree(
  document: ScreenDocument,
  nodeId: string,
  updater: (node: WidgetNode) => WidgetNode
): ScreenDocument {
  const updateNode = (node: WidgetNode): WidgetNode => {
    if (node.id === nodeId) {
      return updater(node);
    }
    return {
      ...node,
      children: node.children.map((child) => {
        if ('slot' in child) {
          return { ...child, node: updateNode(child.node) };
        }
        return updateNode(child);
      }),
    };
  };

  return {
    ...document,
    screen: {
      ...document.screen,
      root: updateNode(document.screen.root),
    },
  };
}

function addNodeToTree(document: ScreenDocument, parentId: string, newNode: WidgetNode): ScreenDocument {
  const addNode = (node: WidgetNode): WidgetNode => {
    if (node.id === parentId) {
      return {
        ...node,
        children: [...node.children, newNode],
      };
    }
    return {
      ...node,
      children: node.children.map((child) => {
        if ('slot' in child) {
          return { ...child, node: addNode(child.node) };
        }
        return addNode(child);
      }),
    };
  };

  return {
    ...document,
    screen: {
      ...document.screen,
      root: addNode(document.screen.root),
    },
  };
}
