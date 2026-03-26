import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Plus, X } from 'lucide-react';
import {
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
} from '../services/userService';
import './styles/Address.css';

const emptyAddress = { label: '', address_line: '', city: '', postal_code: '', is_default: false };

function AddressCard({ label, address_line, city, postal_code, is_default, onEdit }) {
  return (
    <div className="address-card">
      <div className="address-card__header">
        <div className="address-card__contact">
          <span className="address-card__name">{label}</span>
        </div>
        <button className="address-card__edit" type="button" onClick={onEdit}>
          Edit
        </button>
      </div>
      <p className="address-card__text">
        {address_line}{city ? `, ${city}` : ''}{postal_code ? ` ${postal_code}` : ''}
      </p>
      {is_default && <span className="address-card__badge">Default</span>}
    </div>
  );
}

export default function Address() {
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState([]);
  const [loadingList, setLoadingList] = useState(true);

  // Sheet state
  const [showSheet, setShowSheet] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyAddress);
  const [saving, setSaving] = useState(false);
  const [sheetError, setSheetError] = useState('');

  useEffect(() => {
    getAddresses()
      .then(({ data }) => setAddresses(Array.isArray(data) ? data : []))
      .catch(() => {})
      .finally(() => setLoadingList(false));
  }, []);

  const openEdit = (addr) => {
    setEditingId(addr.id);
    setFormData({
      label: addr.label || '',
      address_line: addr.address_line || '',
      city: addr.city || '',
      postal_code: addr.postal_code || '',
      is_default: addr.is_default || false,
    });
    setSheetError('');
    setShowSheet(true);
  };

  const openAdd = () => {
    setEditingId(null);
    setFormData({ ...emptyAddress });
    setSheetError('');
    setShowSheet(true);
  };

  const closeSheet = () => {
    setShowSheet(false);
    setEditingId(null);
  };

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!formData.label.trim() || !formData.address_line.trim()) {
      setSheetError('Label and address are required.');
      return;
    }
    setSaving(true);
    setSheetError('');
    try {
      if (editingId) {
        const { data } = await updateAddress(editingId, formData);
        setAddresses((prev) => prev.map((a) => (a.id === editingId ? data : a)));
      } else {
        const { data } = await addAddress(formData);
        setAddresses((prev) => [...prev, data]);
      }
      closeSheet();
    } catch {
      setSheetError('Failed to save. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!editingId) return;
    setSaving(true);
    try {
      await deleteAddress(editingId);
      setAddresses((prev) => prev.filter((a) => a.id !== editingId));
      closeSheet();
    } catch {
      setSheetError('Failed to delete. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="address-page">
      {/* Nav Bar */}
      <div className="address-navbar">
        <button
          className="address-navbar__back"
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
        <span className="address-navbar__title">Address</span>
      </div>

      {/* Address List */}
      <div className="address-list">
        {loadingList ? (
          <p className="address-loading">Loading...</p>
        ) : addresses.length === 0 ? (
          <p className="address-empty">No addresses saved yet.</p>
        ) : (
          addresses.map((addr) => (
            <AddressCard
              key={addr.id}
              {...addr}
              onEdit={() => openEdit(addr)}
            />
          ))
        )}
      </div>

      {/* Add Address Button */}
      <div className="address-footer">
        <button className="address-add-btn" type="button" onClick={openAdd}>
          <Plus size={18} strokeWidth={2.5} />
          <span>Add address</span>
        </button>
      </div>

      {/* ── Edit / Add Bottom Sheet ── */}
      {showSheet && (
        <>
          <div className="address-overlay" onClick={closeSheet} />
          <div className="address-sheet">
            <div className="address-sheet__header">
              <span className="address-sheet__title">
                {editingId ? 'Edit Address' : 'New Address'}
              </span>
              <button
                className="address-sheet__close"
                type="button"
                onClick={closeSheet}
              >
                <X size={20} />
              </button>
            </div>

            {/* Label */}
            <div className="address-sheet-form">
              <label className="address-sheet-label">
                Label<span className="address-sheet-label__req">*</span>
              </label>
              <input
                className="address-sheet-input"
                type="text"
                placeholder="e.g. Home, Office"
                value={formData.label}
                onChange={(e) => updateField('label', e.target.value)}
              />
            </div>

            {/* Address Line */}
            <div className="address-sheet-form">
              <label className="address-sheet-label">
                Address<span className="address-sheet-label__req">*</span>
              </label>
              <textarea
                className="address-sheet-input address-sheet-textarea"
                placeholder="Street address"
                rows={3}
                value={formData.address_line}
                onChange={(e) => updateField('address_line', e.target.value)}
              />
            </div>

            {/* City */}
            <div className="address-sheet-form">
              <label className="address-sheet-label">City</label>
              <input
                className="address-sheet-input"
                type="text"
                placeholder="City"
                value={formData.city}
                onChange={(e) => updateField('city', e.target.value)}
              />
            </div>

            {/* Postal Code */}
            <div className="address-sheet-form">
              <label className="address-sheet-label">Postal Code</label>
              <input
                className="address-sheet-input"
                type="text"
                placeholder="Postal code"
                value={formData.postal_code}
                onChange={(e) => updateField('postal_code', e.target.value)}
              />
            </div>

            {/* Default toggle */}
            <label className="address-default-toggle">
              <input
                type="checkbox"
                checked={formData.is_default}
                onChange={(e) => updateField('is_default', e.target.checked)}
              />
              <span className="address-default-toggle__label">
                Set as default address
              </span>
            </label>

            {sheetError && <p className="address-sheet-error">{sheetError}</p>}

            {/* Actions */}
            <button
              className="address-sheet-save"
              type="button"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Address'}
            </button>

            {editingId && (
              <button
                className="address-sheet-delete"
                type="button"
                onClick={handleDelete}
                disabled={saving}
              >
                Delete Address
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
