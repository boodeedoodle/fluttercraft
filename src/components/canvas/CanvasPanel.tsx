import { useEditorStore } from '../../state/editor-store';
import { PreviewRenderer } from '../../core/render/preview-renderer';

export function CanvasPanel() {
  const { document, selectedNodeId, selectNode } = useEditorStore();

  return (
    <section className="panel-section panel-section--fill">
      <div className="panel-section__header">Canvas</div>
      <div className="canvas-stage">
        <div className="phone-frame">
          <PreviewRenderer
            node={document.screen.root}
            selectedNodeId={selectedNodeId}
            onNodeClick={selectNode}
          />
        </div>
      </div>
    </section>
  );
}
