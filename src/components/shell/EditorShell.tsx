import { CanvasPanel } from '../canvas/CanvasPanel';
import { InspectorPanel } from '../inspector/InspectorPanel';
import { PalettePanel } from '../palette/PalettePanel';
import { TreePanel } from '../tree/TreePanel';
import { EditorHeader } from './EditorHeader';

export function EditorShell() {
  return (
    <div className="app-shell">
      <EditorHeader />
      <div className="app-body">
        <aside className="panel panel-left">
          <PalettePanel />
          <TreePanel />
        </aside>
        <main className="panel panel-center">
          <CanvasPanel />
        </main>
        <aside className="panel panel-right">
          <InspectorPanel />
        </aside>
      </div>
    </div>
  );
}
