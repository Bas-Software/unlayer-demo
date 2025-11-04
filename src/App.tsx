import { useRef, useState } from 'react';
import EmailEditor, { EditorRef, Design } from 'react-email-editor';
import PreviewModal from './components/PreviewModal';
import PDFPreviewModal from './components/PDFPreviewModal';
import MergeTagsEditor from './components/MergeTagsEditor';
import './App.css';

const STORAGE_KEY = 'unlayer-design';

// Default merge tag values
const getDefaultMergeTags = () => ({
  customer: {
    name: 'Jan van der Berg',
    address: 'Hoofdstraat 45',
    city: 'Amsterdam',
    postalCode: '1012 AB',
    country: 'Nederland',
  },
  tenant: {
    companyName: 'Smilda Transport B.V.',
    address: 'Industrieweg 123',
    city: 'Rotterdam',
    postalCode: '3045 CD',
    country: 'Nederland',
  },
  invoice: {
    number: 'FACT-2025-042',
    date: '15 januari 2025',
    totalExclVat: '€ 2.450,00',
    totalVat: '€ 514,50',
    totalInclVat: '€ 2.964,50',
  },
  invoiceLines: [
    {
      description: 'Transport Amsterdam - Utrecht',
      quantity: '2',
      price: '€ 450,00',
      vatPercentage: '21%',
      total: '€ 900,00',
    },
    {
      description: 'Opslag en handling',
      quantity: '12',
      price: '€ 75,00',
      vatPercentage: '21%',
      total: '€ 900,00',
    },
    {
      description: 'Expeditiekosten',
      quantity: '1',
      price: '€ 650,00',
      vatPercentage: '21%',
      total: '€ 650,00',
    },
  ],
  vatTotals: [
    {
      percentage: '21%',
      amount: '€ 514,50',
      base: '€ 2.450,00',
    },
  ],
  usesAssemble: false,
  usesDisassemble: false,
  usesPacking: false,
  usesUnpack: false,
});

function App() {
  const emailEditorRef = useRef<EditorRef>(null);
  const [previewHtml, setPreviewHtml] = useState('');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isPdfLoading, setIsPdfLoading] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState('');
  const [mergeTags, setMergeTags] = useState(getDefaultMergeTags());
  const [isMergeTagsEditorOpen, setIsMergeTagsEditorOpen] = useState(false);

  const saveDesign = () => {
    const editor = emailEditorRef.current?.editor;
    if (!editor) return;

    editor.saveDesign((design: Design) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(design));
      alert('Design saved successfully!');
    });
  };

  const loadDesign = () => {
    const editor = emailEditorRef.current?.editor;
    if (!editor) return;

    const savedDesign = localStorage.getItem(STORAGE_KEY);
    if (savedDesign) {
      const design = JSON.parse(savedDesign);
      editor.loadDesign(design);
      alert('Design loaded successfully!');
    } else {
      alert('No saved design found!');
    }
  };

  // Convert managed merge tags to Unlayer format
  const convertMergeTagsForExport = () => {
    return {
      '{{customer.name}}': mergeTags.customer.name,
      '{{customer.address}}': mergeTags.customer.address,
      '{{customer.city}}': mergeTags.customer.city,
      '{{customer.postalCode}}': mergeTags.customer.postalCode,
      '{{customer.country}}': mergeTags.customer.country,
      '{{tenant.companyName}}': mergeTags.tenant.companyName,
      '{{tenant.address}}': mergeTags.tenant.address,
      '{{tenant.city}}': mergeTags.tenant.city,
      '{{tenant.postalCode}}': mergeTags.tenant.postalCode,
      '{{tenant.country}}': mergeTags.tenant.country,
      '{{invoice.number}}': mergeTags.invoice.number,
      '{{invoice.date}}': mergeTags.invoice.date,
      '{{invoice.totalExclVat}}': mergeTags.invoice.totalExclVat,
      '{{invoice.totalVat}}': mergeTags.invoice.totalVat,
      '{{invoice.totalInclVat}}': mergeTags.invoice.totalInclVat,
      invoiceLines: {
        repeat: mergeTags.invoiceLines,
      },
      vatTotals: {
        repeat: mergeTags.vatTotals,
      },
      '{{usesAssemble}}': mergeTags.usesAssemble ? 'true' : 'false',
      '{{usesDisassemble}}': mergeTags.usesDisassemble ? 'true' : 'false',
      '{{usesPacking}}': mergeTags.usesPacking ? 'true' : 'false',
      '{{usesUnpack}}': mergeTags.usesUnpack ? 'true' : 'false',
    };
  };

  const showPreview = () => {
    const editor = emailEditorRef.current?.editor;
    if (!editor) return;

    setIsLoading(true);
    editor.exportHtml((data) => {
      const { html } = data;
      setPreviewHtml(html);
      setIsPreviewOpen(true);
      setIsLoading(false);
    }, {
      mergeTags: convertMergeTagsForExport(),
    });
  };

  const exportToPdf = () => {
    const editor = emailEditorRef.current?.editor;
    if (!editor) return;

    setIsPdfLoading(true);
    editor.exportPdf(
      (data) => {
        const { url } = data;
        setPdfUrl(url);
        setIsPdfModalOpen(true);
        setIsPdfLoading(false);
      },
      {
        mergeTags: convertMergeTagsForExport(),
      }
    );
  };

  const onReady = () => {
    console.log('Unlayer editor is ready');

    const editor = emailEditorRef.current?.editor;
    if (editor) {
      // Set up Display Conditions for services
      editor.setDisplayConditions([
        {
          type: 'Services',
          label: 'Assemble',
          description: 'Show this content when assemble service is used',
          before: '{% if usesAssemble %}',
          after: '{% endif %}',
        },
        {
          type: 'Services',
          label: 'Disassemble',
          description: 'Show this content when disassemble service is used',
          before: '{% if usesDisassemble %}',
          after: '{% endif %}',
        },
        {
          type: 'Services',
          label: 'Packing',
          description: 'Show this content when packing service is used',
          before: '{% if usesPacking %}',
          after: '{% endif %}',
        },
        {
          type: 'Services',
          label: 'Unpack',
          description: 'Show this content when unpack service is used',
          before: '{% if usesUnpack %}',
          after: '{% endif %}',
        },
      ]);
    }
  };

  const editorOptions = {
    appearance: {
      theme: 'modern_dark',
      panels: {
        tools: {
          dock: 'right',
        },
      },
    },
    projectId: 281063,
    features: {
      preview: false,
      userUploads: true,
      headersAndFooters: true,
      textEditor: {
        tables: true,
      },
    },
    editor: {
      contentWidth: '100%',
    },
    displayMode: 'document',
    mergeTags: {
      customer: {
        name: 'Customer',
        mergeTags: {
          name: {
            name: 'Name',
            value: '{{customer.name}}',
            sample: 'John Doe',
          },
          address: {
            name: 'Address',
            value: '{{customer.address}}',
            sample: '123 Main Street',
          },
          city: {
            name: 'City',
            value: '{{customer.city}}',
            sample: 'New York',
          },
          postalCode: {
            name: 'Postal code',
            value: '{{customer.postalCode}}',
            sample: '10001',
          },
          country: {
            name: 'Country',
            value: '{{customer.country}}',
            sample: 'United States',
          },
        },
      },
      tenant: {
        name: 'Tenant',
        mergeTags: {
          companyName: {
            name: 'Company name',
            value: '{{tenant.companyName}}',
            sample: 'ACME Corporation',
          },
          address: {
            name: 'Address',
            value: '{{tenant.address}}',
            sample: '456 Business Ave',
          },
          city: {
            name: 'City',
            value: '{{tenant.city}}',
            sample: 'San Francisco',
          },
          postalCode: {
            name: 'Postal code',
            value: '{{tenant.postalCode}}',
            sample: '94102',
          },
          country: {
            name: 'Country',
            value: '{{tenant.country}}',
            sample: 'United States',
          },
        },
      },
      invoice: {
        name: 'Invoice',
        mergeTags: {
          number: {
            name: 'Invoice number',
            value: '{{invoice.number}}',
            sample: 'INV-2024-001',
          },
          date: {
            name: 'Invoice date',
            value: '{{invoice.date}}',
            sample: '2024-01-15',
          },
          totalExclVat: {
            name: 'Total excl. VAT',
            value: '{{invoice.totalExclVat}}',
            sample: '€1,000.00',
          },
          totalVat: {
            name: 'Total VAT',
            value: '{{invoice.totalVat}}',
            sample: '€210.00',
          },
          totalInclVat: {
            name: 'Total incl. VAT',
            value: '{{invoice.totalInclVat}}',
            sample: '€1,210.00',
          },
        },
      },
      invoiceLines: {
        name: 'Invoice lines',
        rules: {
          repeat: {
            name: 'Repeat for each invoice line',
            before: '{{#invoiceLines}}',
            after: '{{/invoiceLines}}',
            sample: [
              {
                description: 'Professional services',
                quantity: '10',
                price: '€100.00',
                vatPercentage: '21%',
                total: '€1,000.00',
              },
              {
                description: 'Consulting fees',
                quantity: '5',
                price: '€50.00',
                vatPercentage: '21%',
                total: '€250.00',
              },
              {
                description: 'Software license',
                quantity: '1',
                price: '€500.00',
                vatPercentage: '21%',
                total: '€500.00',
              },
            ],
          },
        },
        mergeTags: {
          description: {
            name: 'Description',
            value: '{{description}}',
          },
          quantity: {
            name: 'Quantity',
            value: '{{quantity}}',
          },
          price: {
            name: 'Price',
            value: '{{price}}',
          },
          vatPercentage: {
            name: 'VAT percentage',
            value: '{{vatPercentage}}',
          },
          total: {
            name: 'Line total',
            value: '{{total}}',
          },
        },
      },
      vatTotals: {
        name: 'VAT totals',
        rules: {
          repeat: {
            name: 'Repeat for each VAT percentage',
            before: '{{#vatTotals}}',
            after: '{{/vatTotals}}',
            sample: [
              {
                percentage: '21%',
                amount: '€367.50',
                base: '€1,750.00',
              },
              {
                percentage: '9%',
                amount: '€45.00',
                base: '€500.00',
              },
            ],
          },
        },
        mergeTags: {
          percentage: {
            name: 'VAT percentage',
            value: '{{percentage}}',
          },
          amount: {
            name: 'VAT amount',
            value: '{{amount}}',
          },
          base: {
            name: 'Base amount',
            value: '{{base}}',
          },
        },
      },
    },
    customJS: ['https://bas-unlayer.ngrok.app/invoice-table-tool.js'],
    tools: {
      'custom#invoice_table': {
        data: {
          invoiceLines: [
            {
              description: 'Professional services',
              quantity: '10',
              price: '€100.00',
              vatPercentage: '21%',
              total: '€1,000.00',
            },
            {
              description: 'Consulting fees',
              quantity: '5',
              price: '€50.00',
              vatPercentage: '21%',
              total: '€250.00',
            },
            {
              description: 'Software license',
              quantity: '1',
              price: '€500.00',
              vatPercentage: '21%',
              total: '€500.00',
            },
          ],
          vatTotals: [
            {
              percentage: '21%',
              amount: '€367.50',
              base: '€1,750.00',
            },
          ],
          invoice: {
            totalExclVat: '€1,750.00',
            totalVat: '€367.50',
            totalInclVat: '€2,117.50',
          },
        },
      },
    },
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Unlayer email editor demo</h1>
        <div className="button-group">
          <button onClick={saveDesign} className="btn btn-primary">
            Save design
          </button>
          <button onClick={loadDesign} className="btn btn-secondary">
            Load design
          </button>
          <button onClick={() => setIsMergeTagsEditorOpen(true)} className="btn btn-secondary">
            Edit merge tags
          </button>
          <button onClick={showPreview} className="btn btn-secondary" disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Preview'}
          </button>
          <button onClick={exportToPdf} className="btn btn-accent" disabled={isPdfLoading}>
            {isPdfLoading ? 'Generating PDF...' : 'Export to PDF'}
          </button>
        </div>
      </header>

      <div className="editor-container">
        <EmailEditor
          ref={emailEditorRef}
          onReady={onReady}
          options={editorOptions}
        />
      </div>

      <PreviewModal
        html={previewHtml}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
      />

      {isPdfModalOpen && (
        <PDFPreviewModal
          pdfUrl={pdfUrl}
          onClose={() => setIsPdfModalOpen(false)}
        />
      )}

      {isMergeTagsEditorOpen && (
        <MergeTagsEditor
          mergeTags={mergeTags}
          onSave={setMergeTags}
          onClose={() => setIsMergeTagsEditorOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
