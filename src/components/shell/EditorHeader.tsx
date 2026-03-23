import { useEditorStore } from '../../state/editor-store';

export function EditorHeader() {
  const { saveStatus, resetToDefault, exportJSON, importJSON } = useEditorStore();

  const handleExport = () => {
    const json = exportJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fluttercraft-document.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const json = event.target?.result as string;
          importJSON(json);
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleReset = () => {
    if (confirm('Reset to default document? All unsaved changes will be lost.')) {
      resetToDefault();
    }
  };

  return (
    <header className="editor-header">
      <div className="header-left">
        <h1 className="app-title">FlutterCraft</h1>
        <span className={`save-status ${saveStatus}`}>
          {saveStatus === 'saved' ? '✓ Saved' : saveStatus === 'unsaved' ? '● Unsaved' : 'Loading...'}
        </span>
      </div>
      <div className="header-actions">
        <button onClick={handleExport} className="btn btn-secondary">
          Export JSON
        </button>
        <button onClick={handleImport} className="btn btn-secondary">
          Import JSON
        </button>
        <button onClick={handleReset} className="btn btn-danger">
          Reset
        </button>
      </div>
    </header>
  );
}
