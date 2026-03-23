import { CanvasPanel } from '../canvas/CanvasPanel';
import { InspectorPanel } from '../inspector/InspectorPanel';
import { PalettePanel } from '../palette/PalettePanel';
import { TreePanel } from '../tree/TreePanel';
import { EditorHeader } from './EditorHeader';
import { useEditorStore } from '../../state/editor-store';

function NotificationToast() {
  const { notification, clearNotification } = useEditorStore();
  
  if (!notification) return null;
  
  return (
    <div
      className={`notification-toast notification-toast--${notification.type}`}
      onClick={clearNotification}
    >
      {notification.message}
    </div>
  );
}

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
      <NotificationToast />
    </div>
  );
}
