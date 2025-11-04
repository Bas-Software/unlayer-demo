(function(unlayer) {
  // Helper function to generate style strings
  function getStyles(values) {
    // General table settings
    var tableWidth = values.tableWidth || '100%';
    var tableMaxWidth = values.tableMaxWidth || 'none';
    var fontFamily = values.fontFamily || '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

    // Header (thead) settings
    var headerBgColor = values.headerBgColor || '#ffffff';
    var headerTextColor = values.headerTextColor || '#333333';
    var headerFontSize = values.headerFontSize || 14;
    var headerFontWeight = values.headerFontWeight || 700;
    var headerPaddingTop = values.headerPaddingTop !== undefined ? values.headerPaddingTop : 14;
    var headerPaddingRight = values.headerPaddingRight !== undefined ? values.headerPaddingRight : 12;
    var headerPaddingBottom = values.headerPaddingBottom !== undefined ? values.headerPaddingBottom : 14;
    var headerPaddingLeft = values.headerPaddingLeft !== undefined ? values.headerPaddingLeft : 12;
    var headerBorderWidth = values.headerBorderWidth !== undefined ? values.headerBorderWidth : 2;
    var headerBorderColor = values.headerBorderColor || '#e0e0e0';

    // Body (tbody) settings
    var bodyBgColor = values.bodyBgColor || '#ffffff';
    var bodyAltBgColor = values.bodyAltBgColor || '#ffffff';
    var bodyTextColor = values.bodyTextColor || '#333333';
    var bodyFontSize = values.bodyFontSize || 14;
    var bodyPaddingTop = values.bodyPaddingTop !== undefined ? values.bodyPaddingTop : 12;
    var bodyPaddingRight = values.bodyPaddingRight !== undefined ? values.bodyPaddingRight : 12;
    var bodyPaddingBottom = values.bodyPaddingBottom !== undefined ? values.bodyPaddingBottom : 12;
    var bodyPaddingLeft = values.bodyPaddingLeft !== undefined ? values.bodyPaddingLeft : 12;
    var bodyBorderWidth = values.bodyBorderWidth !== undefined ? values.bodyBorderWidth : 1;
    var bodyBorderColor = values.bodyBorderColor || '#f5f5f5';
    var enableStripedRows = values.enableStripedRows !== undefined ? values.enableStripedRows : false;

    // Footer (tfoot) settings
    var footerBgColor = values.footerBgColor || '#ffffff';
    var footerTextColor = values.footerTextColor || '#333333';
    var footerFontSize = values.footerFontSize || 14;
    var footerPaddingTop = values.footerPaddingTop !== undefined ? values.footerPaddingTop : 12;
    var footerPaddingRight = values.footerPaddingRight !== undefined ? values.footerPaddingRight : 12;
    var footerPaddingBottom = values.footerPaddingBottom !== undefined ? values.footerPaddingBottom : 12;
    var footerPaddingLeft = values.footerPaddingLeft !== undefined ? values.footerPaddingLeft : 12;

    // Subtotal row
    var subtotalFontWeight = values.subtotalFontWeight || 600;
    var subtotalBgColor = values.subtotalBgColor || '#ffffff';

    // VAT row
    var vatFontWeight = values.vatFontWeight || 600;
    var vatBgColor = values.vatBgColor || '#ffffff';

    // Total row (grand total)
    var totalFontWeight = values.totalFontWeight || 700;
    var totalFontSize = values.totalFontSize !== undefined ? values.totalFontSize : (bodyFontSize + 1);
    var totalBgColor = values.totalBgColor || '#ffffff';
    var totalBorderWidth = values.totalBorderWidth !== undefined ? values.totalBorderWidth : 2;
    var totalBorderColor = values.totalBorderColor || '#e0e0e0';

    return {
      tableStyle:
        'width: ' + tableWidth + ';' +
        'max-width: ' + tableMaxWidth + ';' +
        'border-collapse: collapse;' +
        'font-size: ' + bodyFontSize + 'px;' +
        'font-family: ' + fontFamily + ';' +
        'color: ' + bodyTextColor + ';',
      thStyle:
        'background-color: ' + headerBgColor + ';' +
        'color: ' + headerTextColor + ';' +
        'padding: ' + headerPaddingTop + 'px ' + headerPaddingRight + 'px ' + headerPaddingBottom + 'px ' + headerPaddingLeft + 'px;' +
        'border-bottom: ' + headerBorderWidth + 'px solid ' + headerBorderColor + ';' +
        'font-size: ' + headerFontSize + 'px;' +
        'font-weight: ' + headerFontWeight + ';' +
        'text-align: left;',
      tdStyle:
        'background-color: ' + bodyBgColor + ';' +
        'color: ' + bodyTextColor + ';' +
        'padding: ' + bodyPaddingTop + 'px ' + bodyPaddingRight + 'px ' + bodyPaddingBottom + 'px ' + bodyPaddingLeft + 'px;' +
        'border-bottom: ' + bodyBorderWidth + 'px solid ' + bodyBorderColor + ';',
      tdAltStyle:
        'background-color: ' + bodyAltBgColor + ';' +
        'color: ' + bodyTextColor + ';' +
        'padding: ' + bodyPaddingTop + 'px ' + bodyPaddingRight + 'px ' + bodyPaddingBottom + 'px ' + bodyPaddingLeft + 'px;' +
        'border-bottom: ' + bodyBorderWidth + 'px solid ' + bodyBorderColor + ';',
      footerCellStyle:
        'background-color: ' + footerBgColor + ';' +
        'color: ' + footerTextColor + ';' +
        'padding: ' + footerPaddingTop + 'px ' + footerPaddingRight + 'px ' + footerPaddingBottom + 'px ' + footerPaddingLeft + 'px;' +
        'font-size: ' + footerFontSize + 'px;',
      subtotalStyle:
        'background-color: ' + subtotalBgColor + ';' +
        'font-weight: ' + subtotalFontWeight + ';',
      vatStyle:
        'background-color: ' + vatBgColor + ';' +
        'font-weight: ' + vatFontWeight + ';',
      totalStyle:
        'background-color: ' + totalBgColor + ';' +
        'font-weight: ' + totalFontWeight + ';' +
        'font-size: ' + totalFontSize + 'px;' +
        'border-top: ' + totalBorderWidth + 'px solid ' + totalBorderColor + ';',
      enableStripedRows: enableStripedRows,
      headerBorderColor: headerBorderColor,
      totalBorderColor: totalBorderColor,
      bodyPaddingTop: bodyPaddingTop
    };
  }

  // Function to render table with merge tags (for export)
  function renderMergeTagTable(values) {
    var styles = getStyles(values);
    var showVatSummary = values.showVatSummary !== false;

    var vatSummarySection = showVatSummary ?
      '<tr>' +
        '<td colspan="5" style="' + styles.footerCellStyle + ' padding-top: ' + (styles.bodyPaddingTop * 1.5) + 'px; border-bottom: none;">' +
          '<strong>VAT summary</strong>' +
        '</td>' +
      '</tr>' +
      '{{#vatTotals}}' +
      '<tr>' +
        '<td colspan="2" style="' + styles.footerCellStyle + ' border-bottom: none;">VAT {{percentage}}</td>' +
        '<td style="' + styles.footerCellStyle + ' text-align: right; border-bottom: none;">{{base}}</td>' +
        '<td style="' + styles.footerCellStyle + ' border-bottom: none;"></td>' +
        '<td style="' + styles.footerCellStyle + ' text-align: right; border-bottom: none;">{{amount}}</td>' +
      '</tr>' +
      '{{/vatTotals}}'
      : '';

    return '<table style="' + styles.tableStyle + '">' +
      '<thead>' +
        '<tr>' +
          '<th style="' + styles.thStyle + '">Omschrijving</th>' +
          '<th style="' + styles.thStyle + ' text-align: center;">Aantal</th>' +
          '<th style="' + styles.thStyle + ' text-align: right;">Bedrag</th>' +
          '<th style="' + styles.thStyle + ' text-align: right;">Totaal</th>' +
          '<th style="' + styles.thStyle + ' text-align: center;">Btw</th>' +
        '</tr>' +
      '</thead>' +
      '<tbody>' +
        '{{#invoiceLines}}' +
        '<tr>' +
          '<td style="' + styles.tdStyle + '">{{description}}</td>' +
          '<td style="' + styles.tdStyle + ' text-align: center;">{{quantity}}</td>' +
          '<td style="' + styles.tdStyle + ' text-align: right;">{{price}}</td>' +
          '<td style="' + styles.tdStyle + ' text-align: right;">{{total}}</td>' +
          '<td style="' + styles.tdStyle + ' text-align: center;">{{vatPercentage}}</td>' +
        '</tr>' +
        '{{/invoiceLines}}' +
      '</tbody>' +
      '<tfoot>' +
        vatSummarySection +
        '<tr style="' + styles.subtotalStyle + '">' +
          '<td colspan="3" style="' + styles.footerCellStyle + ' border-bottom: none;"></td>' +
          '<td style="' + styles.footerCellStyle + ' text-align: right; padding-top: ' + (styles.bodyPaddingTop * 1.5) + 'px; border-bottom: none;">Subtotaal</td>' +
          '<td style="' + styles.footerCellStyle + ' text-align: right; padding-top: ' + (styles.bodyPaddingTop * 1.5) + 'px; border-bottom: none;">{{invoice.totalExclVat}}</td>' +
        '</tr>' +
        '<tr style="' + styles.vatStyle + '">' +
          '<td colspan="3" style="' + styles.footerCellStyle + ' border-bottom: none;"></td>' +
          '<td style="' + styles.footerCellStyle + ' text-align: right; border-bottom: none;">21% Btw</td>' +
          '<td style="' + styles.footerCellStyle + ' text-align: right; border-bottom: none;">{{invoice.totalVat}}</td>' +
        '</tr>' +
        '<tr style="' + styles.totalStyle + '">' +
          '<td colspan="3" style="' + styles.footerCellStyle + ' border-bottom: none; border-top: ' + (values.totalBorderWidth || 2) + 'px solid ' + styles.totalBorderColor + ';"></td>' +
          '<td style="' + styles.footerCellStyle + ' text-align: right; border-bottom: none; border-top: ' + (values.totalBorderWidth || 2) + 'px solid ' + styles.totalBorderColor + ';">Totaal</td>' +
          '<td style="' + styles.footerCellStyle + ' text-align: right; border-bottom: none; border-top: ' + (values.totalBorderWidth || 2) + 'px solid ' + styles.totalBorderColor + ';">{{invoice.totalInclVat}}</td>' +
        '</tr>' +
      '</tfoot>' +
    '</table>';
  }

  // Function to render table with sample data (for viewer)
  function renderSampleDataTable(values) {
    var styles = getStyles(values);
    var showVatSummary = values.showVatSummary !== false;
    var data = values.data || {};

    // Invoice lines with optional striped rows
    var invoiceLinesHTML = '';
    if (data.invoiceLines && data.invoiceLines.length > 0) {
      for (var i = 0; i < data.invoiceLines.length; i++) {
        var line = data.invoiceLines[i];
        var rowStyle = (styles.enableStripedRows && i % 2 === 1) ? styles.tdAltStyle : styles.tdStyle;
        invoiceLinesHTML +=
          '<tr>' +
            '<td style="' + rowStyle + '">' + line.description + '</td>' +
            '<td style="' + rowStyle + ' text-align: center;">' + line.quantity + '</td>' +
            '<td style="' + rowStyle + ' text-align: right;">' + line.price + '</td>' +
            '<td style="' + rowStyle + ' text-align: right;">' + line.total + '</td>' +
            '<td style="' + rowStyle + ' text-align: center;">' + line.vatPercentage + '</td>' +
          '</tr>';
      }
    }

    // VAT summary
    var vatSummarySection = '';
    if (showVatSummary) {
      vatSummarySection +=
        '<tr>' +
          '<td colspan="5" style="' + styles.footerCellStyle + ' padding-top: ' + (styles.bodyPaddingTop * 1.5) + 'px; border-bottom: none;">' +
            '<strong>VAT summary</strong>' +
          '</td>' +
        '</tr>';

      if (data.vatTotals && data.vatTotals.length > 0) {
        for (var j = 0; j < data.vatTotals.length; j++) {
          var vat = data.vatTotals[j];
          vatSummarySection +=
            '<tr>' +
              '<td colspan="2" style="' + styles.footerCellStyle + ' border-bottom: none;">VAT ' + vat.percentage + '</td>' +
              '<td style="' + styles.footerCellStyle + ' text-align: right; border-bottom: none;">' + vat.base + '</td>' +
              '<td style="' + styles.footerCellStyle + ' border-bottom: none;"></td>' +
              '<td style="' + styles.footerCellStyle + ' text-align: right; border-bottom: none;">' + vat.amount + '</td>' +
            '</tr>';
        }
      }
    }

    // Totals
    var invoice = data.invoice || {};

    return '<table style="' + styles.tableStyle + '">' +
      '<thead>' +
        '<tr>' +
          '<th style="' + styles.thStyle + '">Omschrijving</th>' +
          '<th style="' + styles.thStyle + ' text-align: center;">Aantal</th>' +
          '<th style="' + styles.thStyle + ' text-align: right;">Bedrag</th>' +
          '<th style="' + styles.thStyle + ' text-align: right;">Totaal</th>' +
          '<th style="' + styles.thStyle + ' text-align: center;">Btw</th>' +
        '</tr>' +
      '</thead>' +
      '<tbody>' +
        invoiceLinesHTML +
      '</tbody>' +
      '<tfoot>' +
        vatSummarySection +
        '<tr style="' + styles.subtotalStyle + '">' +
          '<td colspan="3" style="' + styles.footerCellStyle + ' border-bottom: none;"></td>' +
          '<td style="' + styles.footerCellStyle + ' text-align: right; padding-top: ' + (styles.bodyPaddingTop * 1.5) + 'px; border-bottom: none;">Subtotaal</td>' +
          '<td style="' + styles.footerCellStyle + ' text-align: right; padding-top: ' + (styles.bodyPaddingTop * 1.5) + 'px; border-bottom: none;">' + (invoice.totalExclVat || '') + '</td>' +
        '</tr>' +
        '<tr style="' + styles.vatStyle + '">' +
          '<td colspan="3" style="' + styles.footerCellStyle + ' border-bottom: none;"></td>' +
          '<td style="' + styles.footerCellStyle + ' text-align: right; border-bottom: none;">21% Btw</td>' +
          '<td style="' + styles.footerCellStyle + ' text-align: right; border-bottom: none;">' + (invoice.totalVat || '') + '</td>' +
        '</tr>' +
        '<tr style="' + styles.totalStyle + '">' +
          '<td colspan="3" style="' + styles.footerCellStyle + ' border-bottom: none; border-top: ' + (values.totalBorderWidth || 2) + 'px solid ' + styles.totalBorderColor + ';"></td>' +
          '<td style="' + styles.footerCellStyle + ' text-align: right; border-bottom: none; border-top: ' + (values.totalBorderWidth || 2) + 'px solid ' + styles.totalBorderColor + ';">Totaal</td>' +
          '<td style="' + styles.footerCellStyle + ' text-align: right; border-bottom: none; border-top: ' + (values.totalBorderWidth || 2) + 'px solid ' + styles.totalBorderColor + ';">' + (invoice.totalInclVat || '') + '</td>' +
        '</tr>' +
      '</tfoot>' +
    '</table>';
  }

  unlayer.registerTool({
    name: 'invoice_table',
    label: 'Invoice table',
    icon: 'fa-table',
    supportedDisplayModes: ['document'],
    options: {
      general: {
        title: 'General',
        position: 1,
        options: {
          tableWidth: {
            label: 'Table width',
            defaultValue: '100%',
            widget: 'text',
          },
          tableMaxWidth: {
            label: 'Max width',
            defaultValue: 'none',
            widget: 'text',
          },
          fontFamily: {
            label: 'Font family',
            defaultValue: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            widget: 'text',
          },
          showVatSummary: {
            label: 'Show VAT summary',
            defaultValue: true,
            widget: 'toggle',
          },
        },
      },
      headerStyle: {
        title: 'Header (thead)',
        position: 2,
        options: {
          headerBgColor: {
            label: 'Background color',
            defaultValue: '#ffffff',
            widget: 'color_picker',
          },
          headerTextColor: {
            label: 'Text color',
            defaultValue: '#333333',
            widget: 'color_picker',
          },
          headerFontSize: {
            label: 'Font size',
            defaultValue: 14,
            widget: 'counter',
          },
          headerFontWeight: {
            label: 'Font weight',
            defaultValue: 700,
            widget: 'counter',
          },
          headerPaddingTop: {
            label: 'Padding top',
            defaultValue: 14,
            widget: 'counter',
          },
          headerPaddingRight: {
            label: 'Padding right',
            defaultValue: 12,
            widget: 'counter',
          },
          headerPaddingBottom: {
            label: 'Padding bottom',
            defaultValue: 14,
            widget: 'counter',
          },
          headerPaddingLeft: {
            label: 'Padding left',
            defaultValue: 12,
            widget: 'counter',
          },
          headerBorderWidth: {
            label: 'Border width',
            defaultValue: 2,
            widget: 'counter',
          },
          headerBorderColor: {
            label: 'Border color',
            defaultValue: '#e0e0e0',
            widget: 'color_picker',
          },
        },
      },
      bodyStyle: {
        title: 'Body (tbody)',
        position: 3,
        options: {
          bodyBgColor: {
            label: 'Background color',
            defaultValue: '#ffffff',
            widget: 'color_picker',
          },
          bodyTextColor: {
            label: 'Text color',
            defaultValue: '#333333',
            widget: 'color_picker',
          },
          bodyFontSize: {
            label: 'Font size',
            defaultValue: 14,
            widget: 'counter',
          },
          bodyPaddingTop: {
            label: 'Padding top',
            defaultValue: 12,
            widget: 'counter',
          },
          bodyPaddingRight: {
            label: 'Padding right',
            defaultValue: 12,
            widget: 'counter',
          },
          bodyPaddingBottom: {
            label: 'Padding bottom',
            defaultValue: 12,
            widget: 'counter',
          },
          bodyPaddingLeft: {
            label: 'Padding left',
            defaultValue: 12,
            widget: 'counter',
          },
          bodyBorderWidth: {
            label: 'Border width',
            defaultValue: 1,
            widget: 'counter',
          },
          bodyBorderColor: {
            label: 'Border color',
            defaultValue: '#f5f5f5',
            widget: 'color_picker',
          },
          enableStripedRows: {
            label: 'Enable striped rows',
            defaultValue: false,
            widget: 'toggle',
          },
          bodyAltBgColor: {
            label: 'Alternate row color',
            defaultValue: '#ffffff',
            widget: 'color_picker',
          },
        },
      },
      footerStyle: {
        title: 'Footer (tfoot)',
        position: 4,
        options: {
          footerBgColor: {
            label: 'Background color',
            defaultValue: '#ffffff',
            widget: 'color_picker',
          },
          footerTextColor: {
            label: 'Text color',
            defaultValue: '#333333',
            widget: 'color_picker',
          },
          footerFontSize: {
            label: 'Font size',
            defaultValue: 14,
            widget: 'counter',
          },
          footerPaddingTop: {
            label: 'Padding top',
            defaultValue: 12,
            widget: 'counter',
          },
          footerPaddingRight: {
            label: 'Padding right',
            defaultValue: 12,
            widget: 'counter',
          },
          footerPaddingBottom: {
            label: 'Padding bottom',
            defaultValue: 12,
            widget: 'counter',
          },
          footerPaddingLeft: {
            label: 'Padding left',
            defaultValue: 12,
            widget: 'counter',
          },
        },
      },
      subtotalStyle: {
        title: 'Subtotal row',
        position: 5,
        options: {
          subtotalFontWeight: {
            label: 'Font weight',
            defaultValue: 600,
            widget: 'counter',
          },
          subtotalBgColor: {
            label: 'Background color',
            defaultValue: '#ffffff',
            widget: 'color_picker',
          },
        },
      },
      vatStyle: {
        title: 'VAT row',
        position: 6,
        options: {
          vatFontWeight: {
            label: 'Font weight',
            defaultValue: 600,
            widget: 'counter',
          },
          vatBgColor: {
            label: 'Background color',
            defaultValue: '#ffffff',
            widget: 'color_picker',
          },
        },
      },
      totalStyle: {
        title: 'Total row',
        position: 7,
        options: {
          totalFontWeight: {
            label: 'Font weight',
            defaultValue: 700,
            widget: 'counter',
          },
          totalFontSize: {
            label: 'Font size',
            defaultValue: 15,
            widget: 'counter',
          },
          totalBgColor: {
            label: 'Background color',
            defaultValue: '#ffffff',
            widget: 'color_picker',
          },
          totalBorderWidth: {
            label: 'Border width',
            defaultValue: 2,
            widget: 'counter',
          },
          totalBorderColor: {
            label: 'Border color',
            defaultValue: '#e0e0e0',
            widget: 'color_picker',
          },
        },
      },
    },
    values: {},
    renderer: {
      Viewer: unlayer.createViewer({
        render: function(values) {
          // If we have sample data, render it; otherwise render merge tags
          if (values.data && values.data.invoiceLines) {
            return renderSampleDataTable(values);
          } else {
            return renderMergeTagTable(values);
          }
        }
      }),
      exporters: {
        web: function(values) {
          return renderMergeTagTable(values);
        },
        email: function(values) {
          return renderMergeTagTable(values);
        },
        document: function(values) {
          return renderMergeTagTable(values);
        },
      },
      head: {
        css: function() {
          return '';
        },
        js: function() {
          return '';
        },
      },
    },
    validator: function() {
      return [];
    },
  });

  console.log('Invoice table tool registered from external file');
})(window.unlayer);
