import { useState } from 'react';
import { useEditorStore } from '../../state/editor-store';
import { exportScreen } from '../../export/flutter/export-screen';

export function ExportPanel() {
  const { document: doc } = useEditorStore();
  const [isOpen, setIsOpen] = useState(false);

  const dartCode = exportScreen(doc);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(dartCode);
      alert('Copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([dartCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = globalThis.document.createElement('a');
    a.href = url;
    a.download = `${doc.screen.name || 'screen'}.dart`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="export-panel">
      {!isOpen ? (
        <button onClick={() => setIsOpen(true)} className="btn btn-secondary">
          View Flutter Export
        </button>
      ) : (
        <div className="export-content">
          <div className="export-header">
            <h3 className="export-title">Flutter Export</h3>
            <div className="export-actions">
              <button onClick={handleCopy} className="btn btn-secondary">
                Copy
              </button>
              <button onClick={handleDownload} className="btn btn-secondary">
                Download
              </button>
              <button onClick={() => setIsOpen(false)} className="btn btn-danger">
                Close
              </button>
            </div>
          </div>
          <pre className="export-code">{dartCode}</pre>
        </div>
      )}
    </div>
  );
}
