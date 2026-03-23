import { WIDGET_DEFINITIONS } from '../../core/schema/widget-definitions';
import { createWidgetNode } from '../../core/defaults/create-default-document';
import { useEditorStore } from '../../state/editor-store';
import { canHaveMultipleChildren, canHaveSingleChild } from '../../core/validation/parent-child-rules';

export function PalettePanel() {
  const { document, selectedNodeId, addNode } = useEditorStore();

  const handleWidgetClick = (widgetType: string) => {
    if (!selectedNodeId) {
      // If nothing selected, try to add to the body slot
      const scaffold = document.screen.root;
      const bodyChild = scaffold.children.find(
        (child): child is { slot: 'body'; node: any } => 'slot' in child && child.slot === 'body'
      );
      if (bodyChild && bodyChild.node) {
        const targetNode = canHaveMultipleChildren(bodyChild.node.type)
          ? bodyChild.node
          : bodyChild.node;
        const newNode = createWidgetNode(widgetType as any);
        addNode(targetNode.id, newNode);
      }
      return;
    }

    // Find the selected node and check if it can have children
    const selectedNode = findNodeById(document.screen.root, selectedNodeId);
    if (!selectedNode) return;

    // Check if this widget type can have children
    if (canHaveMultipleChildren(selectedNode.type)) {
      const newNode = createWidgetNode(widgetType as any);
      addNode(selectedNode.id, newNode);
    } else if (canHaveSingleChild(selectedNode.type) && selectedNode.children.length === 0) {
      const newNode = createWidgetNode(widgetType as any);
      addNode(selectedNode.id, newNode);
    }
    // Otherwise, do nothing - invalid drop target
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

function findNodeById(node: any, nodeId: string | null): any | null {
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
