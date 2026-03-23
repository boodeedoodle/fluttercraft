import { useEditorStore } from '../../state/editor-store';
import type { WidgetNode } from '../../core/schema/document-schema';
import { ExportPanel } from '../export/ExportPanel';

export function InspectorPanel() {
  const { document, selectedNodeId, updateNodeProps } = useEditorStore();

  const selectedNode = findNodeById(document.screen.root, selectedNodeId);
  
  console.log('[InspectorPanel] selectedNodeId:', selectedNodeId, 'selectedNode:', selectedNode?.type);

  return (
    <section className="panel-section">
      <div className="panel-section__header">Inspector</div>
      {!selectedNodeId || !selectedNode ? (
        <div className="empty-state">
          Select a widget to edit its supported Flutter properties.
        </div>
      ) : (
        <div className="inspector-content">
          <div className="inspector-node-info">
            <strong>{selectedNode.type}</strong>
            <small className="inspector-node-id">{selectedNode.id}</small>
          </div>
          <NodeProperties node={selectedNode} onUpdate={updateNodeProps} />
        </div>
      )}
      <ExportPanel />
    </section>
  );
}

function findNodeById(
  node: WidgetNode,
  nodeId: string | null
): WidgetNode | null {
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

interface NodePropertiesProps {
  node: WidgetNode;
  onUpdate: (nodeId: string, props: Record<string, unknown>) => void;
}

function NodeProperties({ node, onUpdate }: NodePropertiesProps) {
  switch (node.type) {
    case 'Text':
      return (
        <TextProperties
          node={node}
          onUpdate={(props) => onUpdate(node.id, props)}
        />
      );
    case 'ElevatedButton':
      return (
        <ButtonProperties
          node={node}
          onUpdate={(props) => onUpdate(node.id, props)}
        />
      );
    case 'Column':
    case 'Row':
      return (
        <LayoutProperties
          node={node}
          onUpdate={(props) => onUpdate(node.id, props)}
        />
      );
    case 'Scaffold':
      return (
        <ScaffoldProperties
          node={node}
          onUpdate={(props) => onUpdate(node.id, props)}
        />
      );
    case 'Container':
      return (
        <ContainerProperties
          node={node}
          onUpdate={(props) => onUpdate(node.id, props)}
        />
      );
    case 'Card':
      return (
        <CardProperties
          node={node}
          onUpdate={(props) => onUpdate(node.id, props)}
        />
      );
    case 'TextField':
      return (
        <TextFieldProperties
          node={node}
          onUpdate={(props) => onUpdate(node.id, props)}
        />
      );
    case 'Image':
      return (
        <ImageProperties
          node={node}
          onUpdate={(props) => onUpdate(node.id, props)}
        />
      );
    case 'Icon':
      return (
        <IconProperties
          node={node}
          onUpdate={(props) => onUpdate(node.id, props)}
        />
      );
    case 'Stack':
      return (
        <StackProperties
          node={node}
          onUpdate={(props) => onUpdate(node.id, props)}
        />
      );
    case 'ListView':
      return (
        <ListViewProperties
          node={node}
          onUpdate={(props) => onUpdate(node.id, props)}
        />
      );
    case 'Spacer':
      return (
        <SpacerProperties
          node={node}
          onUpdate={(props) => onUpdate(node.id, props)}
        />
      );
    default:
      return (
        <div className="empty-state">
          Property editing not yet implemented for {node.type}
        </div>
      );
  }
}

interface TextPropertiesProps {
  node: WidgetNode;
  onUpdate: (props: Record<string, unknown>) => void;
}

function TextProperties({ node, onUpdate }: TextPropertiesProps) {
  return (
    <div className="inspector-properties">
      <div className="inspector-property">
        <label htmlFor="text-content">Text Content</label>
        <input
          id="text-content"
          type="text"
          value={String(node.props.text ?? '')}
          onChange={(e) => onUpdate({ text: e.target.value })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="text-fontsize">Font Size</label>
        <input
          id="text-fontsize"
          type="number"
          value={Number(node.props.fontSize ?? 16)}
          onChange={(e) => onUpdate({ fontSize: Number(e.target.value) })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="text-fontweight">Font Weight</label>
        <select
          id="text-fontweight"
          value={String(node.props.fontWeight ?? 'normal')}
          onChange={(e) => onUpdate({ fontWeight: e.target.value })}
        >
          <option value="normal">Normal</option>
          <option value="bold">Bold</option>
          <option value="w100">W100</option>
          <option value="w200">W200</option>
          <option value="w300">W300</option>
          <option value="w400">W400</option>
          <option value="w500">W500</option>
          <option value="w600">W600</option>
          <option value="w700">W700</option>
          <option value="w800">W800</option>
          <option value="w900">W900</option>
        </select>
      </div>
    </div>
  );
}

interface ButtonPropertiesProps {
  node: WidgetNode;
  onUpdate: (props: Record<string, unknown>) => void;
}

function ButtonProperties({ node, onUpdate }: ButtonPropertiesProps) {
  return (
    <div className="inspector-properties">
      <div className="inspector-property">
        <label htmlFor="button-label">Button Label</label>
        <input
          id="button-label"
          type="text"
          value={String(node.props.label ?? '')}
          onChange={(e) => onUpdate({ label: e.target.value })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="button-bg">Background Color</label>
        <input
          id="button-bg"
          type="color"
          value={String(node.props.backgroundColor ?? '#111827')}
          onChange={(e) => onUpdate({ backgroundColor: e.target.value })}
        />
      </div>
    </div>
  );
}

interface LayoutPropertiesProps {
  node: WidgetNode;
  onUpdate: (props: Record<string, unknown>) => void;
}

function LayoutProperties({ node, onUpdate }: LayoutPropertiesProps) {
  return (
    <div className="inspector-properties">
      <div className="inspector-property">
        <label htmlFor="layout-padding">Padding</label>
        <input
          id="layout-padding"
          type="number"
          value={Number(node.props.padding ?? 0)}
          onChange={(e) => onUpdate({ padding: Number(e.target.value) })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="layout-gap">Gap</label>
        <input
          id="layout-gap"
          type="number"
          value={Number(node.props.gap ?? 8)}
          onChange={(e) => onUpdate({ gap: Number(e.target.value) })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="layout-mainaxis">Main Axis Alignment</label>
        <select
          id="layout-mainaxis"
          value={String(node.props.mainAxisAlignment ?? 'start')}
          onChange={(e) => onUpdate({ mainAxisAlignment: e.target.value })}
        >
          <option value="start">Start</option>
          <option value="center">Center</option>
          <option value="end">End</option>
          <option value="spaceBetween">Space Between</option>
          <option value="spaceAround">Space Around</option>
          <option value="spaceEvenly">Space Evenly</option>
        </select>
      </div>
      <div className="inspector-property">
        <label htmlFor="layout-crossaxis">Cross Axis Alignment</label>
        <select
          id="layout-crossaxis"
          value={String(node.props.crossAxisAlignment ?? 'start')}
          onChange={(e) => onUpdate({ crossAxisAlignment: e.target.value })}
        >
          <option value="start">Start</option>
          <option value="center">Center</option>
          <option value="end">End</option>
          <option value="stretch">Stretch</option>
        </select>
      </div>
    </div>
  );
}

interface ScaffoldPropertiesProps {
  node: WidgetNode;
  onUpdate: (props: Record<string, unknown>) => void;
}

function ScaffoldProperties({ node, onUpdate }: ScaffoldPropertiesProps) {
  return (
    <div className="inspector-properties">
      <div className="inspector-property">
        <label htmlFor="scaffold-bg">Background Color</label>
        <input
          id="scaffold-bg"
          type="color"
          value={String(node.props.backgroundColor ?? '#FFFFFF')}
          onChange={(e) => onUpdate({ backgroundColor: e.target.value })}
        />
      </div>
    </div>
  );
}

interface ContainerPropertiesProps {
  node: WidgetNode;
  onUpdate: (props: Record<string, unknown>) => void;
}

function ContainerProperties({ node, onUpdate }: ContainerPropertiesProps) {
  return (
    <div className="inspector-properties">
      <div className="inspector-property">
        <label htmlFor="container-padding">Padding</label>
        <input
          id="container-padding"
          type="number"
          value={Number(node.props.padding ?? 0)}
          onChange={(e) => onUpdate({ padding: Number(e.target.value) })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="container-bg">Background Color</label>
        <input
          id="container-bg"
          type="color"
          value={String(node.props.backgroundColor ?? '#FFFFFF')}
          onChange={(e) => onUpdate({ backgroundColor: e.target.value })}
        />
      </div>
    </div>
  );
}

interface TextFieldPropertiesProps {
  node: WidgetNode;
  onUpdate: (props: Record<string, unknown>) => void;
}

function TextFieldProperties({ node, onUpdate }: TextFieldPropertiesProps) {
  return (
    <div className="inspector-properties">
      <div className="inspector-property">
        <label htmlFor="textfield-hint">Hint Text</label>
        <input
          id="textfield-hint"
          type="text"
          value={String(node.props.hintText ?? '')}
          onChange={(e) => onUpdate({ hintText: e.target.value })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="textfield-label">Label Text</label>
        <input
          id="textfield-label"
          type="text"
          value={String(node.props.labelText ?? '')}
          onChange={(e) => onUpdate({ labelText: e.target.value })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="textfield-obscure">Obscure Text (Password)</label>
        <input
          id="textfield-obscure"
          type="checkbox"
          checked={Boolean(node.props.obscureText ?? false)}
          onChange={(e) => onUpdate({ obscureText: e.target.checked })}
        />
      </div>
    </div>
  );
}

interface ImagePropertiesProps {
  node: WidgetNode;
  onUpdate: (props: Record<string, unknown>) => void;
}

function ImageProperties({ node, onUpdate }: ImagePropertiesProps) {
  return (
    <div className="inspector-properties">
      <div className="inspector-property">
        <label htmlFor="image-src">Image URL</label>
        <input
          id="image-src"
          type="text"
          value={String(node.props.src ?? '')}
          onChange={(e) => onUpdate({ src: e.target.value })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="image-width">Width</label>
        <input
          id="image-width"
          type="number"
          value={Number(node.props.width ?? 200)}
          onChange={(e) => onUpdate({ width: Number(e.target.value) })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="image-height">Height</label>
        <input
          id="image-height"
          type="number"
          value={Number(node.props.height ?? 150)}
          onChange={(e) => onUpdate({ height: Number(e.target.value) })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="image-fit">Fit Mode</label>
        <select
          id="image-fit"
          value={String(node.props.fit ?? 'cover')}
          onChange={(e) => onUpdate({ fit: e.target.value })}
        >
          <option value="cover">Cover</option>
          <option value="contain">Contain</option>
          <option value="fill">Fill</option>
          <option value="fitWidth">Fit Width</option>
          <option value="fitHeight">Fit Height</option>
          <option value="none">None</option>
          <option value="scaleDown">Scale Down</option>
        </select>
      </div>
    </div>
  );
}

interface IconPropertiesProps {
  node: WidgetNode;
  onUpdate: (props: Record<string, unknown>) => void;
}

function IconProperties({ node, onUpdate }: IconPropertiesProps) {
  return (
    <div className="inspector-properties">
      <div className="inspector-property">
        <label htmlFor="icon-name">Icon Name</label>
        <input
          id="icon-name"
          type="text"
          value={String(node.props.icon ?? 'star')}
          onChange={(e) => onUpdate({ icon: e.target.value })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="icon-size">Size</label>
        <input
          id="icon-size"
          type="number"
          value={Number(node.props.size ?? 24)}
          onChange={(e) => onUpdate({ size: Number(e.target.value) })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="icon-color">Color</label>
        <input
          id="icon-color"
          type="color"
          value={String(node.props.color ?? '#000000')}
          onChange={(e) => onUpdate({ color: e.target.value })}
        />
      </div>
    </div>
  );
}

interface StackPropertiesProps {
  node: WidgetNode;
  onUpdate: (props: Record<string, unknown>) => void;
}

function StackProperties({ node, onUpdate }: StackPropertiesProps) {
  return (
    <div className="inspector-properties">
      <div className="inspector-property">
        <label htmlFor="stack-padding">Padding</label>
        <input
          id="stack-padding"
          type="number"
          value={Number(node.props.padding ?? 0)}
          onChange={(e) => onUpdate({ padding: Number(e.target.value) })}
        />
      </div>
    </div>
  );
}

interface ListViewPropertiesProps {
  node: WidgetNode;
  onUpdate: (props: Record<string, unknown>) => void;
}

function ListViewProperties({ node, onUpdate }: ListViewPropertiesProps) {
  return (
    <div className="inspector-properties">
      <div className="inspector-property">
        <label htmlFor="listview-padding">Padding</label>
        <input
          id="listview-padding"
          type="number"
          value={Number(node.props.padding ?? 8)}
          onChange={(e) => onUpdate({ padding: Number(e.target.value) })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="listview-gap">Gap</label>
        <input
          id="listview-gap"
          type="number"
          value={Number(node.props.gap ?? 8)}
          onChange={(e) => onUpdate({ gap: Number(e.target.value) })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="listview-scroll">Scroll Direction</label>
        <select
          id="listview-scroll"
          value={String(node.props.scrollDirection ?? 'vertical')}
          onChange={(e) => onUpdate({ scrollDirection: e.target.value })}
        >
          <option value="vertical">Vertical</option>
          <option value="horizontal">Horizontal</option>
        </select>
      </div>
    </div>
  );
}

interface SpacerPropertiesProps {
  node: WidgetNode;
  onUpdate: (props: Record<string, unknown>) => void;
}

function SpacerProperties({ node, onUpdate }: SpacerPropertiesProps) {
  return (
    <div className="inspector-properties">
      <div className="inspector-property">
        <label htmlFor="spacer-flex">Flex Factor</label>
        <input
          id="spacer-flex"
          type="number"
          value={Number(node.props.flex ?? 1)}
          onChange={(e) => onUpdate({ flex: Number(e.target.value) })}
        />
      </div>
    </div>
  );
}

interface CardPropertiesProps {
  node: WidgetNode;
  onUpdate: (props: Record<string, unknown>) => void;
}

function CardProperties({ node, onUpdate }: CardPropertiesProps) {
  return (
    <div className="inspector-properties">
      <div className="inspector-property">
        <label htmlFor="card-padding">Padding</label>
        <input
          id="card-padding"
          type="number"
          value={Number(node.props.padding ?? 16)}
          onChange={(e) => onUpdate({ padding: Number(e.target.value) })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="card-elevation">Elevation</label>
        <input
          id="card-elevation"
          type="number"
          value={Number(node.props.elevation ?? 2)}
          onChange={(e) => onUpdate({ elevation: Number(e.target.value) })}
        />
      </div>
      <div className="inspector-property">
        <label htmlFor="card-radius">Border Radius</label>
        <input
          id="card-radius"
          type="number"
          value={Number(node.props.borderRadius ?? 8)}
          onChange={(e) => onUpdate({ borderRadius: Number(e.target.value) })}
        />
      </div>
    </div>
  );
}
