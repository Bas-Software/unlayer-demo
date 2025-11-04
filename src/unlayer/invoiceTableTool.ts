export const invoiceTableTool = {
  name: 'invoice_table',
  label: 'Invoice table',
  icon: 'fa-table',
  supportedDisplayModes: ['web', 'email'],
  options: {
    layout: {
      title: 'Layout',
      position: 1,
      options: {
        tableWidth: {
          label: 'Table width',
          defaultValue: '100%',
          widget: 'text',
        },
        cellPadding: {
          label: 'Cell padding',
          defaultValue: 10,
          widget: 'counter',
        },
        borderWidth: {
          label: 'Border width',
          defaultValue: 1,
          widget: 'counter',
        },
      },
    },
    colors: {
      title: 'Colors',
      position: 2,
      options: {
        headerBgColor: {
          label: 'Header background',
          defaultValue: '#2563eb',
          widget: 'color_picker',
        },
        headerTextColor: {
          label: 'Header text',
          defaultValue: '#ffffff',
          widget: 'color_picker',
        },
        borderColor: {
          label: 'Border color',
          defaultValue: '#e5e7eb',
          widget: 'color_picker',
        },
        footerBgColor: {
          label: 'Footer background',
          defaultValue: '#f3f4f6',
          widget: 'color_picker',
        },
        totalRowBgColor: {
          label: 'Total row background',
          defaultValue: '#e0e7ff',
          widget: 'color_picker',
        },
      },
    },
    typography: {
      title: 'Typography',
      position: 3,
      options: {
        fontSize: {
          label: 'Font size',
          defaultValue: 14,
          widget: 'counter',
        },
        headerFontSize: {
          label: 'Header font size',
          defaultValue: 14,
          widget: 'counter',
        },
      },
    },
    content: {
      title: 'Content',
      position: 4,
      options: {
        showVatSummary: {
          label: 'Show VAT summary',
          defaultValue: true,
          widget: 'toggle',
        },
      },
    },
  },
  values: {},
  renderer: {
    Viewer: {
      render(values: any) {
        const {
          tableWidth = '100%',
          cellPadding = 10,
          borderWidth = 1,
          headerBgColor = '#2563eb',
          headerTextColor = '#ffffff',
          borderColor = '#e5e7eb',
          footerBgColor = '#f3f4f6',
          totalRowBgColor = '#e0e7ff',
          fontSize = 14,
          headerFontSize = 14,
          showVatSummary = true,
        } = values;

        const tableStyle = `
          width: ${tableWidth};
          border-collapse: collapse;
          font-size: ${fontSize}px;
          font-family: Arial, sans-serif;
        `;

        const thStyle = `
          background-color: ${headerBgColor};
          color: ${headerTextColor};
          padding: ${cellPadding}px;
          border: ${borderWidth}px solid ${borderColor};
          font-size: ${headerFontSize}px;
          font-weight: 600;
          text-align: left;
        `;

        const tdStyle = `
          padding: ${cellPadding}px;
          border: ${borderWidth}px solid ${borderColor};
        `;

        const footerRowStyle = `
          background-color: ${footerBgColor};
          font-weight: 500;
        `;

        const totalRowStyle = `
          background-color: ${totalRowBgColor};
          font-weight: 600;
        `;

        const grandTotalStyle = `
          background-color: ${headerBgColor};
          color: ${headerTextColor};
          font-weight: 700;
          font-size: ${fontSize + 2}px;
        `;

        const vatSummarySection = showVatSummary ? `
          <tr style="${footerRowStyle}">
            <td colspan="5" style="${tdStyle} padding-top: ${cellPadding * 1.5}px;">
              <strong>VAT summary</strong>
            </td>
          </tr>
          {{#vatTotals}}
          <tr>
            <td colspan="2" style="${tdStyle}">VAT {{percentage}}</td>
            <td style="${tdStyle} text-align: right;">{{base}}</td>
            <td style="${tdStyle}"></td>
            <td style="${tdStyle} text-align: right;">{{amount}}</td>
          </tr>
          {{/vatTotals}}
        ` : '';

        return `
          <table style="${tableStyle}">
            <thead>
              <tr>
                <th style="${thStyle}">Description</th>
                <th style="${thStyle} text-align: center;">Quantity</th>
                <th style="${thStyle} text-align: right;">Price</th>
                <th style="${thStyle} text-align: center;">VAT %</th>
                <th style="${thStyle} text-align: right;">Total</th>
              </tr>
            </thead>
            <tbody>
              {{#invoiceLines}}
              <tr>
                <td style="${tdStyle}">{{description}}</td>
                <td style="${tdStyle} text-align: center;">{{quantity}}</td>
                <td style="${tdStyle} text-align: right;">{{price}}</td>
                <td style="${tdStyle} text-align: center;">{{vatPercentage}}</td>
                <td style="${tdStyle} text-align: right;">{{total}}</td>
              </tr>
              {{/invoiceLines}}
            </tbody>
            <tfoot>
              ${vatSummarySection}
              <tr style="${totalRowStyle}">
                <td colspan="4" style="${tdStyle} text-align: right; padding-top: ${cellPadding * 1.5}px;">Subtotal (excl. VAT)</td>
                <td style="${tdStyle} text-align: right; padding-top: ${cellPadding * 1.5}px;">{{invoice.totalExclVat}}</td>
              </tr>
              <tr style="${totalRowStyle}">
                <td colspan="4" style="${tdStyle} text-align: right;">Total VAT</td>
                <td style="${tdStyle} text-align: right;">{{invoice.totalVat}}</td>
              </tr>
              <tr style="${grandTotalStyle}">
                <td colspan="4" style="${tdStyle} text-align: right;">Total (incl. VAT)</td>
                <td style="${tdStyle} text-align: right;">{{invoice.totalInclVat}}</td>
              </tr>
            </tfoot>
          </table>
        `;
      },
    },
    exporters: {
      web(values: any) {
        return this.Viewer.render(values);
      },
      email(values: any) {
        return this.Viewer.render(values);
      },
    },
    head: {
      css() {
        return '';
      },
      js() {
        return '';
      },
    },
  },
  validator() {
    return [];
  },
};
