import { useEffect, useRef } from 'react';
import './PreviewModal.css';

interface PreviewModalProps {
  html: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function PreviewModal({ html, isOpen, onClose }: PreviewModalProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (iframeRef.current && html) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(html);
        doc.close();
      }
    }
  }, [html]);

  if (!isOpen) return null;

  return (
    <div className="preview-modal-overlay" onClick={onClose}>
      <div className="preview-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="preview-modal-header">
          <h2>Email preview</h2>
          <button className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="preview-modal-body">
          <iframe
            ref={iframeRef}
            className="preview-iframe"
            title="Email Preview"
            sandbox="allow-same-origin"
          />
        </div>
      </div>
    </div>
  );
}
