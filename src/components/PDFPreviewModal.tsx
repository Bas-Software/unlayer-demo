import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import './PDFPreviewModal.css';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PDFPreviewModalProps {
  pdfUrl: string;
  onClose: () => void;
}

export default function PDFPreviewModal({ pdfUrl, onClose }: PDFPreviewModalProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setIsLoading(false);
  }

  function onDocumentLoadError(error: Error) {
    console.error('Error loading PDF:', error);
    setError('Failed to load PDF. Please try again.');
    setIsLoading(false);
  }

  function goToPrevPage() {
    setPageNumber((prev) => Math.max(prev - 1, 1));
  }

  function goToNextPage() {
    setPageNumber((prev) => Math.min(prev + 1, numPages));
  }

  function handleDownload() {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = 'unlayer-document.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function handleOpenInNewTab() {
    window.open(pdfUrl, '_blank');
  }

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }

  return (
    <div className="pdf-modal-overlay" onClick={handleBackdropClick}>
      <div className="pdf-modal-content">
        <div className="pdf-modal-header">
          <h2>PDF preview</h2>
          <div className="pdf-modal-actions">
            <button onClick={handleOpenInNewTab} className="btn btn-secondary" disabled={isLoading || !!error}>
              Open in new tab
            </button>
            <button onClick={handleDownload} className="btn btn-primary" disabled={isLoading || !!error}>
              Download PDF
            </button>
            <button onClick={onClose} className="pdf-modal-close">×</button>
          </div>
        </div>

        <div className="pdf-modal-body">
          {isLoading && <div className="pdf-loading">Loading PDF...</div>}

          {error && <div className="pdf-error">{error}</div>}

          {!error && (
            <>
              <Document
                file={pdfUrl}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={onDocumentLoadError}
                loading=""
              >
                <Page
                  pageNumber={pageNumber}
                  renderTextLayer={true}
                  renderAnnotationLayer={true}
                  width={800}
                />
              </Document>

              {numPages > 0 && (
                <div className="pdf-controls">
                  <button
                    onClick={goToPrevPage}
                    disabled={pageNumber <= 1}
                    className="btn btn-secondary"
                  >
                    Previous
                  </button>
                  <span className="pdf-page-info">
                    Page {pageNumber} of {numPages}
                  </span>
                  <button
                    onClick={goToNextPage}
                    disabled={pageNumber >= numPages}
                    className="btn btn-secondary"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
