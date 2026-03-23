import { useEditorStore } from '../../state/editor-store';
import type { WidgetNode } from '../../core/schema/document-schema';

interface TreeNodeProps {
  node: WidgetNode;
  depth?: number;
  selectedNodeId: string | null;
  onNodeClick: (nodeId: string) => void;
  onDelete: (nodeId: string) => void;
  onMove: (nodeId: string, direction: 'up' | 'down') => void;
  isRoot: boolean;
}

function TreeNode({ node, depth = 0, selectedNodeId, onNodeClick, onDelete, onMove, isRoot }: TreeNodeProps) {
  const isSelected = selectedNodeId === node.id;

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(node.id);
  };

  const handleMoveUp = (e: React.MouseEvent) => {
    e.stopPropagation();
    onMove(node.id, 'up');
  };

  const handleMoveDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    onMove(node.id, 'down');
  };

  return (
    <div className="tree-node" style={{ paddingLeft: `${depth * 12}px` }}>
      <div
        className={`tree-node__label ${isSelected ? 'tree-node__label--selected' : ''}`}
        onClick={() => onNodeClick(node.id)}
      >
        <span>{node.type}</span>
        {!isRoot && (
          <div className="tree-node-actions">
            <button className="tree-node-action" onClick={handleMoveUp} title="Move up">↑</button>
            <button className="tree-node-action" onClick={handleMoveDown} title="Move down">↓</button>
            <button className="tree-node-action tree-node-action--delete" onClick={handleDelete} title="Delete">×</button>
          </div>
        )}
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
                onDelete={onDelete}
                onMove={onMove}
                isRoot={false}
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
            onDelete={onDelete}
            onMove={onMove}
            isRoot={false}
          />
        );
      })}
    </div>
  );
}

export function TreePanel() {
  const { document, selectedNodeId, selectNode, deleteNode, moveNode } = useEditorStore();

  return (
    <section className="panel-section panel-section--fill">
      <div className="panel-section__header">Tree</div>
      <TreeNode
        node={document.screen.root}
        selectedNodeId={selectedNodeId}
        onNodeClick={selectNode}
        onDelete={deleteNode}
        onMove={moveNode}
        isRoot={true}
      />
    </section>
  );
}
