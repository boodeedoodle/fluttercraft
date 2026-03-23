import { useEditorStore } from '../../state/editor-store';
import type { WidgetNode } from '../../core/schema/document-schema';

interface TreeNodeProps {
  node: WidgetNode;
  depth?: number;
  selectedNodeId: string | null;
  onNodeClick: (nodeId: string) => void;
}

function TreeNode({ node, depth = 0, selectedNodeId, onNodeClick }: TreeNodeProps) {
  const isSelected = selectedNodeId === node.id;

  return (
    <div className="tree-node" style={{ paddingLeft: `${depth * 12}px` }}>
      <div
        className={`tree-node__label ${isSelected ? 'tree-node__label--selected' : ''}`}
        onClick={() => onNodeClick(node.id)}
      >
        {node.type}
      </div>
      {node.children.map((child) => {
        if ('slot' in child) {
          return (
            <div className="tree-slot" key={`${node.id}:${child.slot}`}>
              <div className="tree-slot__label">{child.slot}</div>
              <TreeNode
                depth={depth + 1}
                node={child.node}
                selectedNodeId={selectedNodeId}
                onNodeClick={onNodeClick}
              />
            </div>
          );
        }

        return (
          <TreeNode
            depth={depth + 1}
            key={child.id}
            node={child}
            selectedNodeId={selectedNodeId}
            onNodeClick={onNodeClick}
          />
        );
      })}
    </div>
  );
}

export function TreePanel() {
  const { document, selectedNodeId, selectNode } = useEditorStore();

  return (
    <section className="panel-section panel-section--fill">
      <div className="panel-section__header">Tree</div>
      <TreeNode
        node={document.screen.root}
        selectedNodeId={selectedNodeId}
        onNodeClick={selectNode}
      />
    </section>
  );
}
