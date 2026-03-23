import { WIDGET_DEFINITIONS } from '../../core/schema/widget-definitions';
import { createWidgetNode } from '../../core/defaults/create-default-document';
import { useEditorStore } from '../../state/editor-store';
import { canHaveMultipleChildren, canHaveSingleChild, isLeafWidget } from '../../core/validation/parent-child-rules';
import type { WidgetNode } from '../../core/schema/document-schema';

export function PalettePanel() {
  const { document, selectedNodeId, addNode } = useEditorStore();

  const handleWidgetClick = (widgetType: string) => {
    if (!selectedNodeId) {
      // If nothing selected, try to add to the body slot's content (usually a Column)
      const scaffold = document.screen.root;
      const bodyChild = scaffold.children.find(
        (child): child is { slot: 'body'; node: WidgetNode } => 'slot' in child && child.slot === 'body'
      );
      if (bodyChild && bodyChild.node) {
        const targetNode = bodyChild.node;
        const newNode = createWidgetNode(widgetType as any);
        addNode(targetNode.id, newNode);
      }
      return;
    }

    // Find the selected node and check if it can have children
    const selectedNode = findNodeById(document.screen.root, selectedNodeId);
    if (!selectedNode) return;

    // Special case: Scaffold uses slots, add to body slot's content
    if (selectedNode.type === 'Scaffold') {
      const bodyChild = selectedNode.children.find(
        (child): child is { slot: 'body'; node: WidgetNode } => 'slot' in child && child.slot === 'body'
      );
      if (bodyChild && bodyChild.node) {
        const targetNode = bodyChild.node;
        const newNode = createWidgetNode(widgetType as any);
        addNode(targetNode.id, newNode);
      }
      return;
    }

    // Leaf widgets cannot have children
    if (isLeafWidget(selectedNode.type)) {
      return;
    }

    // Check if this widget type can have children
    if (canHaveMultipleChildren(selectedNode.type)) {
      const newNode = createWidgetNode(widgetType as any);
      addNode(selectedNode.id, newNode);
    } else if (canHaveSingleChild(selectedNode.type) && selectedNode.children.length === 0) {
      const newNode = createWidgetNode(widgetType as any);
      addNode(selectedNode.id, newNode);
    }
  };

  return (
    <section className="panel-section">
      <div className="panel-section__header">Palette</div>
      <div className="palette-list">
        {WIDGET_DEFINITIONS.map((widget) => (
          <button
            className="palette-item"
            key={widget.type}
            type="button"
            onClick={() => handleWidgetClick(widget.type)}
          >
            <span>{widget.label}</span>
            <small>{widget.type}</small>
          </button>
        ))}
      </div>
      <div className="palette-hint">
        <small>Click a widget to add it to the selected container</small>
      </div>
    </section>
  );
}

function findNodeById(node: WidgetNode, nodeId: string | null): WidgetNode | null {
  if (!nodeId) return null;
  if (node.id === nodeId) return node;

  for (const child of node.children) {
    if ('slot' in child) {
      const found = findNodeById(child.node, nodeId);
      if (found) return found;
    } else {
      const found = findNodeById(child, nodeId);
      if (found) return found;
    }
  }

  return null;
}
