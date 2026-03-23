import { createDefaultDocument } from "../../core/defaults/create-default-document";
import { PreviewRenderer } from "../../core/render/preview-renderer";

const defaultDocument = createDefaultDocument();

export function CanvasPanel() {
  return (
    <section className="panel-section panel-section--fill">
      <div className="panel-section__header">Canvas</div>
      <div className="canvas-stage">
        <div className="phone-frame">
          <PreviewRenderer node={defaultDocument.screen.root} />
        </div>
      </div>
    </section>
  );
}
