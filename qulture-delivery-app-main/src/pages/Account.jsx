import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from '../services/userService';
import { changePassword } from '../services/authService';
import { getErrorMessage } from '../utils/helpers';
import './styles/Account.css';

function maskPhone(phone) {
  if (!phone) return '';
  return '*'.repeat(Math.max(phone.length - 2, 6)) + phone.slice(-2);
}

function maskEmail(email) {
  if (!email) return '';
  const [local, domain] = email.split('@');
  if (!domain) return email;
  const first = local[0] || '';
  const last = local[local.length - 1] || '';
  return `${first}${'*'.repeat(Math.max(local.length - 2, 5))}${last}@${domain}`;
}

export default function Account() {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();

  // Sheet visibility
  const [showNameSheet, setShowNameSheet] = useState(false);
  const [showPhoneSheet, setShowPhoneSheet] = useState(false);
  const [showPasswordSheet, setShowPasswordSheet] = useState(false);

  // Sheet temp state
  const [tempName, setTempName] = useState('');
  const [tempPhone, setTempPhone] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  // Feedback
  const [sheetError, setSheetError] = useState('');
  const [saving, setSaving] = useState(false);

  // ── Name ──
  const openNameSheet = () => {
    setTempName(user?.name || '');
    setSheetError('');
    setShowNameSheet(true);
  };
  const confirmName = async () => {
    if (!tempName.trim()) return;
    setSaving(true);
    setSheetError('');
    try {
      const { data } = await updateProfile({ name: tempName.trim() });
      setUser((prev) => ({ ...prev, name: data.name ?? tempName.trim() }));
      setShowNameSheet(false);
    } catch (err) {
      setSheetError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  // ── Phone ──
  const openPhoneSheet = () => {
    setTempPhone(user?.phone || '');
    setSheetError('');
    setShowPhoneSheet(true);
  };
  const confirmPhone = async () => {
    setSaving(true);
    setSheetError('');
    try {
      const { data } = await updateProfile({ phone: tempPhone.trim() || null });
      setUser((prev) => ({ ...prev, phone: data.phone ?? (tempPhone.trim() || null) }));
      setShowPhoneSheet(false);
    } catch (err) {
      setSheetError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  // ── Change Password ──
  const openPasswordSheet = () => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    setSheetError('');
    setShowPasswordSheet(true);
  };
  const confirmPassword = async () => {
    if (!currentPassword || !newPassword || !confirmNewPassword) {
      setSheetError('Please fill in all fields.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setSheetError('New passwords do not match.');
      return;
    }
    setSaving(true);
    setSheetError('');
    try {
      await changePassword(currentPassword, newPassword);
      setShowPasswordSheet(false);
    } catch (err) {
      const errCode = err.response?.data?.error;
      if (errCode === 'wrong_password') {
        setSheetError('Current password is incorrect.');
      } else if (errCode === 'not_supported') {
        setSheetError('Password change is not available for Google sign-in accounts.');
      } else if (errCode === 'validation_error') {
        setSheetError(err.response?.data?.message || 'Invalid input. Please check your entries.');
      } else {
        setSheetError(getErrorMessage(err));
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="acc-page">
      {/* Navbar */}
      <div className="acc-navbar">
        <button
          className="acc-navbar__back"
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
        <span className="acc-navbar__title">Account</span>
      </div>

      {/* Body */}
      <div className="acc-body">
        {/* Avatar */}
        <div className="acc-avatar">
          {user?.avatar_url ? (
            <img className="acc-avatar__img" src={user.avatar_url} alt={user.name} />
          ) : (
            <div className="acc-avatar__placeholder">
              <User size={36} />
            </div>
          )}
          <p className="acc-avatar__name">{user?.name || 'My Account'}</p>
        </div>

        {/* Group 1: Profile Info */}
        <div className="acc-group">
          <button className="acc-row" type="button" onClick={openNameSheet}>
            <span className="acc-row__label">Name</span>
            <span className="acc-row__right">
              <span className="acc-row__value">{user?.name || '—'}</span>
              <ChevronRight size={18} className="acc-row__chevron" />
            </span>
          </button>
        </div>

        {/* Group 2: Contact & Security */}
        <div className="acc-group">
          <button className="acc-row" type="button" onClick={openPhoneSheet}>
            <span className="acc-row__label">Phone Number</span>
            <span className="acc-row__right">
              <span className="acc-row__value">
                {user?.phone ? maskPhone(user.phone) : 'Add phone'}
              </span>
              <ChevronRight size={18} className="acc-row__chevron" />
            </span>
          </button>

          {/* Email — display only, not editable without OTP re-verification */}
          <div className="acc-row acc-row--static">
            <span className="acc-row__label">Email</span>
            <span className="acc-row__right">
              <span className="acc-row__value">{maskEmail(user?.email)}</span>
            </span>
          </div>

          {!user?.is_google_user && (
            <button className="acc-row" type="button" onClick={openPasswordSheet}>
              <span className="acc-row__label">Change Password</span>
              <span className="acc-row__right">
                <ChevronRight size={18} className="acc-row__chevron" />
              </span>
            </button>
          )}
        </div>
      </div>

      {/* ── Name Bottom Sheet ── */}
      {showNameSheet && (
        <>
          <div className="acc-overlay" onClick={() => setShowNameSheet(false)} />
          <div className="acc-sheet">
            <div className="acc-sheet__header">
              <span className="acc-sheet__title">Name</span>
              <button className="acc-sheet__close" type="button" onClick={() => setShowNameSheet(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="acc-sheet-form">
              <label className="acc-sheet-label">
                Full Name<span className="acc-sheet-label__req">*</span>
              </label>
              <input
                className="acc-sheet-input"
                type="text"
                placeholder="Your name"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
              />
            </div>
            {sheetError && <p className="acc-sheet-error">{sheetError}</p>}
            <button className="acc-confirm-btn" type="button" onClick={confirmName} disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </>
      )}

      {/* ── Phone Number Bottom Sheet ── */}
      {showPhoneSheet && (
        <>
          <div className="acc-overlay" onClick={() => setShowPhoneSheet(false)} />
          <div className="acc-sheet">
            <div className="acc-sheet__header">
              <span className="acc-sheet__title">Phone Number</span>
              <button className="acc-sheet__close" type="button" onClick={() => setShowPhoneSheet(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="acc-sheet-form">
              <label className="acc-sheet-label">Phone Number</label>
              <input
                className="acc-sheet-input"
                type="tel"
                placeholder="e.g. 0812345678"
                value={tempPhone}
                onChange={(e) => setTempPhone(e.target.value)}
              />
            </div>
            {sheetError && <p className="acc-sheet-error">{sheetError}</p>}
            <button className="acc-confirm-btn" type="button" onClick={confirmPhone} disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </>
      )}

      {/* ── Change Password Bottom Sheet ── */}
      {showPasswordSheet && (
        <>
          <div className="acc-overlay" onClick={() => setShowPasswordSheet(false)} />
          <div className="acc-sheet">
            <div className="acc-sheet__header">
              <span className="acc-sheet__title">Change Password</span>
              <button className="acc-sheet__close" type="button" onClick={() => setShowPasswordSheet(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="acc-sheet-form">
              <label className="acc-sheet-label">
                Current Password<span className="acc-sheet-label__req">*</span>
              </label>
              <input
                className="acc-sheet-input"
                type="password"
                placeholder="Current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>
            <div className="acc-sheet-form">
              <label className="acc-sheet-label">
                New Password<span className="acc-sheet-label__req">*</span>
              </label>
              <input
                className="acc-sheet-input"
                type="password"
                placeholder="New password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div className="acc-sheet-form">
              <label className="acc-sheet-label">
                Confirm New Password<span className="acc-sheet-label__req">*</span>
              </label>
              <input
                className="acc-sheet-input"
                type="password"
                placeholder="Confirm new password"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
              />
            </div>
            {sheetError && <p className="acc-sheet-error">{sheetError}</p>}
            <button className="acc-confirm-btn" type="button" onClick={confirmPassword} disabled={saving}>
              {saving ? 'Saving...' : 'Change Password'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
