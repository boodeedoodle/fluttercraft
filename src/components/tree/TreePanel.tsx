import { createDefaultDocument } from "../../core/defaults/create-default-document";
import type { WidgetNode } from "../../core/schema/document-schema";

const defaultDocument = createDefaultDocument();

function TreeNode({ node, depth = 0 }: { node: WidgetNode; depth?: number }) {
  return (
    <div className="tree-node" style={{ paddingLeft: `${depth * 12}px` }}>
      <div className="tree-node__label">{node.type}</div>
      {node.children.map((child) => {
        if ("slot" in child) {
          return (
            <div className="tree-slot" key={`${node.id}:${child.slot}`}>
              <div className="tree-slot__label">{child.slot}</div>
              <TreeNode depth={depth + 1} node={child.node} />
            </div>
          );
        }

        return <TreeNode depth={depth + 1} key={child.id} node={child} />;
      })}
    </div>
  );
}

export function TreePanel() {
  return (
    <section className="panel-section panel-section--fill">
      <div className="panel-section__header">Tree</div>
      <TreeNode node={defaultDocument.screen.root} />
    </section>
  );
}
