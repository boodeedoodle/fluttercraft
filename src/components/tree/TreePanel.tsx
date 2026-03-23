import { useEditorStore } from '../../state/editor-store';
import type { WidgetNode } from '../../core/schema/document-schema';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface SortableItemProps {
  node: WidgetNode;
  depth: number;
  selectedNodeId: string | null;
  onNodeClick: (nodeId: string) => void;
  onDelete: (nodeId: string) => void;
  parentId: string;
  slotKey?: string;
}

function SortableItem({ node, depth, selectedNodeId, onNodeClick, onDelete, parentId, slotKey }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: node.id, data: { parentId, slotKey } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const isSelected = selectedNodeId === node.id;

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(node.id);
  };

  return (
    <div
      ref={setNodeRef}
      className="tree-node"
      style={style}
      data-node-id={node.id}
    >
      <div
        className={`tree-node__label ${isSelected ? 'tree-node__label--selected' : ''}`}
        onClick={() => onNodeClick(node.id)}
        {...attributes}
        {...listeners}
      >
        <span className="tree-node__icon" style={{ paddingLeft: `${depth * 12}px` }}>☰</span>
        <span>{node.type}</span>
        <button
          className="tree-node-action tree-node-action--delete"
          onClick={handleDelete}
          title="Delete"
        >
          ×
        </button>
      </div>
    </div>
  );
}

interface TreeSlotProps {
  slotName: string;
  children: WidgetNode[];
  depth: number;
  selectedNodeId: string | null;
  onNodeClick: (nodeId: string) => void;
  onDelete: (nodeId: string) => void;
  onReorder: (parentId: string, slotKey: string, oldIndex: number, newIndex: number) => void;
  parentId: string;
}

function SortableSlot({ slotName, children, depth, selectedNodeId, onNodeClick, onDelete, onReorder, parentId }: TreeSlotProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const activeId = active.id as string;
      const overId = over.id as string;

      const oldIndex = children.findIndex((child) => child.id === activeId);
      const newIndex = children.findIndex((child) => child.id === overId);

      if (oldIndex !== -1 && newIndex !== -1) {
        onReorder(parentId, slotName, oldIndex, newIndex);
      }
    }
  };

  return (
    <div className="tree-slot">
      <div className="tree-slot__label">{slotName}</div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={children.map((child) => child.id)}
          strategy={verticalListSortingStrategy}
        >
          {children.map((child) => (
            <SortableItem
              key={child.id}
              node={child}
              depth={depth}
              selectedNodeId={selectedNodeId}
              onNodeClick={onNodeClick}
              onDelete={onDelete}
              parentId={parentId}
              slotKey={slotName}
            />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
}

function TreeNode({
  node,
  depth = 0,
  selectedNodeId,
  onNodeClick,
  onDelete,
  isRoot,
  onReorder,
}: {
  node: WidgetNode;
  depth?: number;
  selectedNodeId: string | null;
  onNodeClick: (nodeId: string) => void;
  onDelete: (nodeId: string) => void;
  isRoot: boolean;
  onReorder: (parentId: string, slotKey: string, oldIndex: number, newIndex: number) => void;
}) {
  // Collect direct WidgetNode children (not slot children)
  const directChildren = node.children.filter((child): child is WidgetNode => !('slot' in child));
  
  // Collect slot children
  const slotChildren = node.children.filter((child): child is Extract<WidgetNode['children'][number], { slot: string }> => 'slot' in child);

  return (
    <>
      {!isRoot && (
        <div
          className="tree-node"
          style={{ paddingLeft: `${depth * 12}px` }}
          onClick={() => onNodeClick(node.id)}
        >
          <div className={`tree-node__label ${selectedNodeId === node.id ? 'tree-node__label--selected' : ''}`}>
            <span>{node.type}</span>
          </div>
        </div>
      )}
      
      {/* Render slot children (e.g., Scaffold -> body) */}
      {slotChildren.map((slotChild) => (
        <SortableSlot
          key={`${node.id}:${slotChild.slot}`}
          slotName={slotChild.slot}
          children={[slotChild.node]}
          depth={depth}
          selectedNodeId={selectedNodeId}
          onNodeClick={onNodeClick}
          onDelete={onDelete}
          onReorder={onReorder}
          parentId={node.id}
        />
      ))}
      
      {/* Render direct children (e.g., Column -> Text, Button) */}
      {directChildren.length > 0 && (
        <SortableSlot
          key={`${node.id}:children`}
          slotName="children"
          children={directChildren}
          depth={depth}
          selectedNodeId={selectedNodeId}
          onNodeClick={onNodeClick}
          onDelete={onDelete}
          onReorder={onReorder}
          parentId={node.id}
        />
      )}
      
      {/* Recursively render nested structure for slot-based children */}
      {slotChildren.map((slotChild) => (
        <TreeNode
          key={`${node.id}:${slotChild.slot}:nested`}
          node={slotChild.node}
          depth={depth + 1}
          selectedNodeId={selectedNodeId}
          onNodeClick={onNodeClick}
          onDelete={onDelete}
          isRoot={false}
          onReorder={onReorder}
        />
      ))}
    </>
  );
}

export function TreePanel() {
  const { document, selectedNodeId, selectNode, deleteNode, reorderChildren } = useEditorStore();

  const handleReorder = (parentId: string, slotKey: string, oldIndex: number, newIndex: number) => {
    reorderChildren(parentId, slotKey, oldIndex, newIndex);
  };

  return (
    <section className="panel-section panel-section--fill">
      <div className="panel-section__header">Tree</div>
      <div className="tree-root">
        <TreeNode
          node={document.screen.root}
          selectedNodeId={selectedNodeId}
          onNodeClick={selectNode}
          onDelete={deleteNode}
          isRoot={true}
          onReorder={handleReorder}
        />
      </div>
    </section>
  );
}
