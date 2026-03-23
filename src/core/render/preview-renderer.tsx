import type { SlotChild, WidgetNode } from '../schema/document-schema';

interface PreviewRendererProps {
  node: WidgetNode;
  selectedNodeId?: string | null;
  onNodeClick?: (nodeId: string) => void;
}

function renderChildren(
  children: Array<WidgetNode | SlotChild>,
  selectedNodeId: string | null | undefined,
  onNodeClick?: (nodeId: string) => void
) {
  return children.map((child, index) => {
    if ('slot' in child) {
      return (
        <div className="preview-slot" key={`${child.slot}-${index}`}>
          <div className="preview-slot__label">{child.slot}</div>
          <PreviewRenderer
            node={child.node}
            selectedNodeId={selectedNodeId}
            onNodeClick={onNodeClick}
          />
        </div>
      );
    }

    return (
      <PreviewRenderer
        key={child.id}
        node={child}
        selectedNodeId={selectedNodeId}
        onNodeClick={onNodeClick}
      />
    );
  });
}

export function PreviewRenderer({
  node,
  selectedNodeId = null,
  onNodeClick,
}: PreviewRendererProps) {
  const isSelected = selectedNodeId === node.id;

  const handleClick = () => {
    if (onNodeClick) {
      onNodeClick(node.id);
    }
  };

  const renderPreview = () => {
    switch (node.type) {
      case 'Scaffold':
        return (
          <div className="preview preview-scaffold">
            {renderChildren(node.children, selectedNodeId, onNodeClick)}
          </div>
        );
      case 'Column':
        return (
          <div className="preview preview-column">
            {renderChildren(node.children, selectedNodeId, onNodeClick)}
          </div>
        );
      case 'Row':
        return (
          <div className="preview preview-row">
            {renderChildren(node.children, selectedNodeId, onNodeClick)}
          </div>
        );
      case 'Container':
      case 'Card':
        return (
          <div className="preview preview-box">
            {renderChildren(node.children, selectedNodeId, onNodeClick)}
          </div>
        );
      case 'Text':
        return (
          <div className="preview preview-text">
            {String(node.props.text ?? 'Text')}
          </div>
        );
      case 'ElevatedButton':
        return (
          <button className="preview preview-button" type="button">
            {String(node.props.label ?? 'Button')}
          </button>
        );
      case 'TextField':
        return (
          <input
            className="preview preview-input"
            placeholder={String(node.props.hintText ?? 'Text field')}
            readOnly
          />
        );
      case 'Image':
        return <div className="preview preview-image">Image</div>;
      case 'Icon':
        return (
          <div className="preview preview-icon">
            {String(node.props.icon ?? 'Icon')}
          </div>
        );
      case 'ListView':
        return (
          <div className="preview preview-list">
            {renderChildren(node.children, selectedNodeId, onNodeClick)}
          </div>
        );
      case 'Stack':
        return (
          <div className="preview preview-stack">
            {renderChildren(node.children, selectedNodeId, onNodeClick)}
          </div>
        );
      case 'Spacer':
        return <div className="preview preview-spacer">Spacer</div>;
      default:
        return (
          <div className="preview preview-unknown">{node.type}</div>
        );
    }
  };

  return (
    <div
      className={`preview-node ${isSelected ? 'preview-node--selected' : ''}`}
      onClick={handleClick}
    >
      {renderPreview()}
    </div>
  );
}
