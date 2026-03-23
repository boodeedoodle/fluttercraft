import { create } from 'zustand';
import { createDefaultDocument } from '../core/defaults/create-default-document';
import type { ScreenDocument, WidgetNode, SlotChild } from '../core/schema/document-schema';
import { saveDocument } from '../persistence/local-storage';
import { serializeDocument, parseDocument } from '../persistence/serialize';

const STORAGE_KEY = 'fluttercraft.document';

interface EditorStore {
  document: ScreenDocument;
  selectedNodeId: string | null;
  saveStatus: 'saved' | 'unsaved' | 'loading';
  notification: { message: string; type: 'info' | 'warning' | 'error' } | null;
  setDocument: (doc: ScreenDocument, skipSave?: boolean) => void;
  selectNode: (nodeId: string | null) => void;
  updateNodeProps: (nodeId: string, props: Record<string, unknown>) => void;
  addNode: (parentId: string, node: WidgetNode) => void;
  deleteNode: (nodeId: string) => void;
  moveNode: (nodeId: string, direction: 'up' | 'down') => void;
  reorderChildren: (parentId: string, slotKey: string, oldIndex: number, newIndex: number) => void;
  resetToDefault: () => void;
  exportJSON: () => string;
  importJSON: (json: string) => void;
  markSaved: () => void;
  showNotification: (message: string, type?: 'info' | 'warning' | 'error', duration?: number) => void;
  clearNotification: () => void;
}

// Load initial document from localStorage or use default
function getInitialDocument(): ScreenDocument {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return parseDocument(saved);
    } catch (e) {
      console.error('Failed to parse saved document, using default', e);
    }
  }
  return createDefaultDocument();
}

let notificationTimeout: ReturnType<typeof setTimeout> | null = null;

export const useEditorStore = create<EditorStore>((set, get) => ({
  document: getInitialDocument(),
  selectedNodeId: null,
  saveStatus: 'saved',
  notification: null,
  setDocument: (doc, skipSave = false) => {
    set({ document: doc, saveStatus: skipSave ? 'saved' : 'unsaved' });
    if (!skipSave) {
      saveDocument(serializeDocument(doc));
      set({ saveStatus: 'saved' });
    }
  },
  selectNode: (nodeId) => {
    console.log('[EditorStore] selectNode called with:', nodeId);
    set({ selectedNodeId: nodeId });
  },
  updateNodeProps: (nodeId, newProps) =>
    set((state) => {
      const newDoc = updateNodeInTree(state.document, nodeId, (node) => ({
        ...node,
        props: { ...node.props, ...newProps },
      }));
      saveDocument(serializeDocument(newDoc));
      return { document: newDoc, saveStatus: 'saved' };
    }),
  addNode: (parentId, newNode) =>
    set((state) => {
      const newDoc = addNodeToTree(state.document, parentId, newNode);
      saveDocument(serializeDocument(newDoc));
      // Auto-select the newly added node
      return { document: newDoc, selectedNodeId: newNode.id, saveStatus: 'saved' };
    }),
  deleteNode: (nodeId) =>
    set((state) => {
      const newDoc = deleteNodeFromTree(state.document, nodeId);
      saveDocument(serializeDocument(newDoc));
      return { document: newDoc, selectedNodeId: null, saveStatus: 'saved' };
    }),
  moveNode: (nodeId, direction) =>
    set((state) => {
      const newDoc = moveNodeInTree(state.document, nodeId, direction);
      saveDocument(serializeDocument(newDoc));
      return { document: newDoc, saveStatus: 'saved' };
    }),
  reorderChildren: (parentId, slotKey, oldIndex, newIndex) =>
    set((state) => {
      const newDoc = reorderChildrenInTree(state.document, parentId, slotKey, oldIndex, newIndex);
      saveDocument(serializeDocument(newDoc));
      return { document: newDoc, saveStatus: 'saved' };
    }),
  resetToDefault: () => {
    const defaultDoc = createDefaultDocument();
    saveDocument(serializeDocument(defaultDoc));
    set({ document: defaultDoc, selectedNodeId: null, saveStatus: 'saved' });
  },
  exportJSON: () => serializeDocument(get().document),
  importJSON: (json: string) => {
    try {
      const doc = parseDocument(json);
      saveDocument(serializeDocument(doc));
      set({ document: doc, selectedNodeId: null, saveStatus: 'saved' });
    } catch (e) {
      console.error('Failed to import JSON', e);
    }
  },
  markSaved: () => set({ saveStatus: 'saved' }),
  showNotification: (message, type = 'info', duration = 3000) => {
    // Clear any existing timeout
    if (notificationTimeout) {
      clearTimeout(notificationTimeout);
    }
    set({ notification: { message, type } });
    // Auto-clear after duration
    notificationTimeout = setTimeout(() => {
      set({ notification: null });
      notificationTimeout = null;
    }, duration);
  },
  clearNotification: () => {
    if (notificationTimeout) {
      clearTimeout(notificationTimeout);
      notificationTimeout = null;
    }
    set({ notification: null });
  },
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

function deleteNodeFromTree(document: ScreenDocument, nodeId: string): ScreenDocument {
  // Prevent deleting the root scaffold
  if (document.screen.root.id === nodeId) {
    return document;
  }

  const deleteNode = (node: WidgetNode): WidgetNode => {
    return {
      ...node,
      children: node.children
        .filter((child) => {
          if ('slot' in child) {
            return child.node.id !== nodeId;
          }
          return child.id !== nodeId;
        })
        .map((child) => {
          if ('slot' in child) {
            return { ...child, node: deleteNode(child.node) };
          }
          return deleteNode(child);
        }),
    };
  };

  return {
    ...document,
    screen: {
      ...document.screen,
      root: deleteNode(document.screen.root),
    },
  };
}

function moveNodeInTree(document: ScreenDocument, nodeId: string, direction: 'up' | 'down'): ScreenDocument {
  const moveNode = (node: WidgetNode): WidgetNode => {
    const children = node.children.map((child) => {
      if ('slot' in child) {
        return { ...child, node: moveNode(child.node) };
      }
      return child;
    });

    // Find the index of the node to move
    const index = children.findIndex((child) => {
      if ('slot' in child) {
        return false;
      }
      if (child.id === nodeId) {
        return true;
      }
      // Recursively check in nested children
      return findNodeInTree(child, nodeId);
    });

    if (index === -1) {
      return { ...node, children };
    }

    // Check if we can swap at this level
    const canSwap = direction === 'up' ? index > 0 : index < children.length - 1;

    if (canSwap && !('slot' in children[index])) {
      const swapIndex = direction === 'up' ? index - 1 : index + 1;
      // Don't swap slots with non-slots
      if (!('slot' in children[swapIndex])) {
        const newChildren = [...children];
        [newChildren[index], newChildren[swapIndex]] = [newChildren[swapIndex], newChildren[index]];
        return { ...node, children: newChildren };
      }
    }

    // Recursively try to move in children
    return {
      ...node,
      children: children.map((child) => {
        if ('slot' in child) {
          return { ...child, node: moveNode(child.node) };
        }
        return moveNode(child);
      }),
    };
  };

  function findNodeInTree(node: WidgetNode | SlotChild, targetId: string): boolean {
    if ('slot' in node) {
      return findNodeInTree(node.node, targetId);
    }
    if (node.id === targetId) {
      return true;
    }
    return node.children.some((child) => findNodeInTree(child, targetId));
  }

  return {
    ...document,
    screen: {
      ...document.screen,
      root: moveNode(document.screen.root),
    },
  };
}

function reorderChildrenInTree(
  document: ScreenDocument,
  parentId: string,
  slotKey: string,
  oldIndex: number,
  newIndex: number
): ScreenDocument {
  const reorderNode = (node: WidgetNode): WidgetNode => {
    if (node.id === parentId) {
      // Handle direct children (WidgetNode[] stored directly in children array)
      if (slotKey === 'children') {
        const directChildren = node.children.filter((c): c is WidgetNode => !('slot' in c));
        const reorderedDirectChildren = arrayMove(directChildren, oldIndex, newIndex);
        // Reconstruct children array: keep slots in place, reorder direct children
        const newChildren: Array<WidgetNode | SlotChild> = [];
        let directIndex = 0;
        for (const child of node.children) {
          if ('slot' in child) {
            newChildren.push(child);
          } else {
            newChildren.push(reorderedDirectChildren[directIndex++]);
          }
        }
        return { ...node, children: newChildren };
      }
      
      // Handle slot-based children (e.g., Scaffold's body slot)
      return {
        ...node,
        children: node.children.map((child) => {
          if ('slot' in child && child.slot === slotKey) {
            const newSlotChildren = arrayMove([child.node], oldIndex, newIndex);
            return { ...child, node: newSlotChildren[0] };
          }
          return child;
        }),
      };
    }
    return {
      ...node,
      children: node.children.map((child) => {
        if ('slot' in child) {
          return { ...child, node: reorderNode(child.node) };
        }
        return reorderNode(child);
      }),
    };
  };

  return {
    ...document,
    screen: {
      ...document.screen,
      root: reorderNode(document.screen.root),
    },
  };
}

function arrayMove<T>(array: T[], from: number, to: number): T[] {
  const newArray = [...array];
  const [removed] = newArray.splice(from, 1);
  newArray.splice(to, 0, removed);
  return newArray;
}
