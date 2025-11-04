import { useState } from 'react';
import './MergeTagsEditor.css';

interface InvoiceLine {
  description: string;
  quantity: string;
  price: string;
  vatPercentage: string;
  total: string;
}

interface VatTotal {
  percentage: string;
  amount: string;
  base: string;
}

interface MergeTags {
  customer: {
    name: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  tenant: {
    companyName: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  invoice: {
    number: string;
    date: string;
    totalExclVat: string;
    totalVat: string;
    totalInclVat: string;
  };
  invoiceLines: InvoiceLine[];
  vatTotals: VatTotal[];
  usesAssemble: boolean;
  usesDisassemble: boolean;
  usesPacking: boolean;
  usesUnpack: boolean;
}

interface MergeTagsEditorProps {
  mergeTags: MergeTags;
  onSave: (mergeTags: MergeTags) => void;
  onClose: () => void;
}

const MergeTagsEditor = ({ mergeTags, onSave, onClose }: MergeTagsEditorProps) => {
  const [editedTags, setEditedTags] = useState<MergeTags>(JSON.parse(JSON.stringify(mergeTags)));

  const handleSave = () => {
    onSave(editedTags);
    onClose();
  };

  const updateCustomer = (field: string, value: string) => {
    setEditedTags({
      ...editedTags,
      customer: { ...editedTags.customer, [field]: value },
    });
  };

  const updateTenant = (field: string, value: string) => {
    setEditedTags({
      ...editedTags,
      tenant: { ...editedTags.tenant, [field]: value },
    });
  };

  const updateInvoice = (field: string, value: string) => {
    setEditedTags({
      ...editedTags,
      invoice: { ...editedTags.invoice, [field]: value },
    });
  };

  const updateInvoiceLine = (index: number, field: string, value: string) => {
    const newLines = [...editedTags.invoiceLines];
    newLines[index] = { ...newLines[index], [field]: value };
    setEditedTags({ ...editedTags, invoiceLines: newLines });
  };

  const addInvoiceLine = () => {
    setEditedTags({
      ...editedTags,
      invoiceLines: [
        ...editedTags.invoiceLines,
        {
          description: '',
          quantity: '1',
          price: '€ 0,00',
          vatPercentage: '21%',
          total: '€ 0,00',
        },
      ],
    });
  };

  const removeInvoiceLine = (index: number) => {
    setEditedTags({
      ...editedTags,
      invoiceLines: editedTags.invoiceLines.filter((_, i) => i !== index),
    });
  };

  const updateVatTotal = (index: number, field: string, value: string) => {
    const newTotals = [...editedTags.vatTotals];
    newTotals[index] = { ...newTotals[index], [field]: value };
    setEditedTags({ ...editedTags, vatTotals: newTotals });
  };

  const addVatTotal = () => {
    setEditedTags({
      ...editedTags,
      vatTotals: [
        ...editedTags.vatTotals,
        {
          percentage: '21%',
          amount: '€ 0,00',
          base: '€ 0,00',
        },
      ],
    });
  };

  const removeVatTotal = (index: number) => {
    setEditedTags({
      ...editedTags,
      vatTotals: editedTags.vatTotals.filter((_, i) => i !== index),
    });
  };

  const updateService = (service: 'usesAssemble' | 'usesDisassemble' | 'usesPacking' | 'usesUnpack', value: boolean) => {
    setEditedTags({
      ...editedTags,
      [service]: value,
    });
  };

  return (
    <div className="merge-tags-overlay" onClick={onClose}>
      <div className="merge-tags-modal" onClick={(e) => e.stopPropagation()}>
        <div className="merge-tags-header">
          <h2>Edit merge tags</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <div className="merge-tags-content">
          <section className="merge-tags-section">
            <h3>Customer information</h3>
            <div className="form-grid">
              <div className="form-field">
                <label>Name</label>
                <input
                  type="text"
                  value={editedTags.customer.name}
                  onChange={(e) => updateCustomer('name', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Address</label>
                <input
                  type="text"
                  value={editedTags.customer.address}
                  onChange={(e) => updateCustomer('address', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>City</label>
                <input
                  type="text"
                  value={editedTags.customer.city}
                  onChange={(e) => updateCustomer('city', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Postal code</label>
                <input
                  type="text"
                  value={editedTags.customer.postalCode}
                  onChange={(e) => updateCustomer('postalCode', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Country</label>
                <input
                  type="text"
                  value={editedTags.customer.country}
                  onChange={(e) => updateCustomer('country', e.target.value)}
                />
              </div>
            </div>
          </section>

          <section className="merge-tags-section">
            <h3>Tenant information</h3>
            <div className="form-grid">
              <div className="form-field">
                <label>Company name</label>
                <input
                  type="text"
                  value={editedTags.tenant.companyName}
                  onChange={(e) => updateTenant('companyName', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Address</label>
                <input
                  type="text"
                  value={editedTags.tenant.address}
                  onChange={(e) => updateTenant('address', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>City</label>
                <input
                  type="text"
                  value={editedTags.tenant.city}
                  onChange={(e) => updateTenant('city', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Postal code</label>
                <input
                  type="text"
                  value={editedTags.tenant.postalCode}
                  onChange={(e) => updateTenant('postalCode', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Country</label>
                <input
                  type="text"
                  value={editedTags.tenant.country}
                  onChange={(e) => updateTenant('country', e.target.value)}
                />
              </div>
            </div>
          </section>

          <section className="merge-tags-section">
            <h3>Invoice information</h3>
            <div className="form-grid">
              <div className="form-field">
                <label>Invoice number</label>
                <input
                  type="text"
                  value={editedTags.invoice.number}
                  onChange={(e) => updateInvoice('number', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Invoice date</label>
                <input
                  type="text"
                  value={editedTags.invoice.date}
                  onChange={(e) => updateInvoice('date', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Total excl. VAT</label>
                <input
                  type="text"
                  value={editedTags.invoice.totalExclVat}
                  onChange={(e) => updateInvoice('totalExclVat', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Total VAT</label>
                <input
                  type="text"
                  value={editedTags.invoice.totalVat}
                  onChange={(e) => updateInvoice('totalVat', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Total incl. VAT</label>
                <input
                  type="text"
                  value={editedTags.invoice.totalInclVat}
                  onChange={(e) => updateInvoice('totalInclVat', e.target.value)}
                />
              </div>
            </div>
          </section>

          <section className="merge-tags-section">
            <div className="section-header">
              <h3>Invoice lines</h3>
              <button className="btn-add" onClick={addInvoiceLine}>+ Add line</button>
            </div>
            <div className="table-wrapper">
              <table className="invoice-table">
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>VAT %</th>
                    <th>Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {editedTags.invoiceLines.map((line, index) => (
                    <tr key={index}>
                      <td>
                        <input
                          type="text"
                          value={line.description}
                          onChange={(e) => updateInvoiceLine(index, 'description', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={line.quantity}
                          onChange={(e) => updateInvoiceLine(index, 'quantity', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={line.price}
                          onChange={(e) => updateInvoiceLine(index, 'price', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={line.vatPercentage}
                          onChange={(e) => updateInvoiceLine(index, 'vatPercentage', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={line.total}
                          onChange={(e) => updateInvoiceLine(index, 'total', e.target.value)}
                        />
                      </td>
                      <td>
                        <button
                          className="btn-remove"
                          onClick={() => removeInvoiceLine(index)}
                          disabled={editedTags.invoiceLines.length === 1}
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="merge-tags-section">
            <div className="section-header">
              <h3>VAT totals</h3>
              <button className="btn-add" onClick={addVatTotal}>+ Add VAT total</button>
            </div>
            <div className="table-wrapper">
              <table className="invoice-table">
                <thead>
                  <tr>
                    <th>Percentage</th>
                    <th>Base amount</th>
                    <th>VAT amount</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {editedTags.vatTotals.map((vat, index) => (
                    <tr key={index}>
                      <td>
                        <input
                          type="text"
                          value={vat.percentage}
                          onChange={(e) => updateVatTotal(index, 'percentage', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={vat.base}
                          onChange={(e) => updateVatTotal(index, 'base', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={vat.amount}
                          onChange={(e) => updateVatTotal(index, 'amount', e.target.value)}
                        />
                      </td>
                      <td>
                        <button
                          className="btn-remove"
                          onClick={() => removeVatTotal(index)}
                          disabled={editedTags.vatTotals.length === 1}
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="merge-tags-section">
            <h3>Services</h3>
            <div className="form-grid">
              <div className="form-field checkbox-field">
                <label>
                  <input
                    type="checkbox"
                    checked={editedTags.usesAssemble}
                    onChange={(e) => updateService('usesAssemble', e.target.checked)}
                  />
                  Assemble
                </label>
              </div>
              <div className="form-field checkbox-field">
                <label>
                  <input
                    type="checkbox"
                    checked={editedTags.usesDisassemble}
                    onChange={(e) => updateService('usesDisassemble', e.target.checked)}
                  />
                  Disassemble
                </label>
              </div>
              <div className="form-field checkbox-field">
                <label>
                  <input
                    type="checkbox"
                    checked={editedTags.usesPacking}
                    onChange={(e) => updateService('usesPacking', e.target.checked)}
                  />
                  Packing
                </label>
              </div>
              <div className="form-field checkbox-field">
                <label>
                  <input
                    type="checkbox"
                    checked={editedTags.usesUnpack}
                    onChange={(e) => updateService('usesUnpack', e.target.checked)}
                  />
                  Unpack
                </label>
              </div>
            </div>
          </section>
        </div>

        <div className="merge-tags-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default MergeTagsEditor;
