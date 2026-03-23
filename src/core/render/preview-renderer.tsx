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

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nodeInfo = `${node.type} (${node.id}) - "${node.props?.text || node.props?.label || 'no text'}"`;
    console.log('[PreviewRenderer] Clicked node:', nodeInfo);
    if (onNodeClick) {
      console.log('[PreviewRenderer] Calling onNodeClick with:', node.id);
      onNodeClick(node.id);
    }
  };

  const renderPreview = () => {
    switch (node.type) {
      case 'Scaffold':
        return (
          <div
            className="preview preview-scaffold"
            style={{
              backgroundColor: String(node.props.backgroundColor ?? '#FFFFFF'),
            }}
          >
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
          <div
            className="preview preview-box"
            style={{
              backgroundColor: String(node.props.backgroundColor ?? 'transparent'),
              borderRadius: node.type === 'Card' ? `${Number(node.props.borderRadius ?? 8)}px` : undefined,
            }}
          >
            {renderChildren(node.children, selectedNodeId, onNodeClick)}
          </div>
        );
      case 'Text':
        return (
          <div
            className="preview preview-text"
            style={{
              fontSize: `${Number(node.props.fontSize ?? 16)}px`,
              fontWeight: String(node.props.fontWeight ?? 'normal'),
            }}
          >
            {String(node.props.text ?? 'Text')}
          </div>
        );
      case 'ElevatedButton':
        return (
          <button
            className="preview preview-button"
            type="button"
            style={{
              backgroundColor: String(node.props.backgroundColor ?? '#111827'),
            }}
          >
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
        return (
          <div
            className="preview preview-image"
            style={{
              width: `${Number(node.props.width ?? 200)}px`,
              height: `${Number(node.props.height ?? 150)}px`,
            }}
          >
            Image
          </div>
        );
      case 'Icon':
        return (
          <div
            className="preview preview-icon"
            style={{
              fontSize: `${Number(node.props.size ?? 24)}px`,
              color: String(node.props.color ?? '#000000'),
            }}
          >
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
