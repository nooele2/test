import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Check } from 'lucide-react';
import { getDietaryPreferences, updateDietaryPreferences } from '../services/userService';
import './styles/DietaryPreference.css';

const dietaryOptions = [
  'Vegetarian',
  'Halal-Certified Preference',
  'Lactose-Free',
  'Gluten-Sensitive',
  'Nut Allergy',
  'Low-Carbohydrate',
];

export default function DietaryPreference() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(new Set());
  const [otherChecked, setOtherChecked] = useState(false);
  const [otherText, setOtherText] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getDietaryPreferences()
      .then(({ data }) => {
        const prefs = data?.preferences || [];
        const knownSet = new Set(dietaryOptions);
        const known = prefs.filter((p) => knownSet.has(p));
        const other = prefs.find((p) => !knownSet.has(p));
        setSelected(new Set(known));
        if (other) {
          setOtherChecked(true);
          setOtherText(other);
        }
      })
      .catch(() => {});
  }, []);

  const toggleOption = (option) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(option)) {
        next.delete(option);
      } else {
        next.add(option);
      }
      return next;
    });
  };

  const handleSave = async () => {
    const preferences = [...selected];
    if (otherChecked && otherText.trim()) {
      preferences.push(otherText.trim());
    }
    setSaving(true);
    try {
      await updateDietaryPreferences(preferences);
    } catch {
      // non-blocking
    } finally {
      setSaving(false);
    }
    navigate(-1);
  };

  return (
    <div className="dietary-page">
      {/* Nav Bar */}
      <div className="dietary-navbar">
        <button
          className="dietary-navbar__back"
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
        <span className="dietary-navbar__title">Dietary Preference</span>
      </div>

      {/* Body */}
      <div className="dietary-body">
        <p className="dietary-desc">
          See dishes that match your preferences. Your selections are applied
          automatically to your dietary filters.
        </p>

        {/* Checkbox Options */}
        <div className="dietary-options">
          {dietaryOptions.map((option) => (
            <label key={option} className="dietary-option" onClick={() => toggleOption(option)}>
              <span
                className={`dietary-option__checkbox${
                  selected.has(option) ? ' dietary-option__checkbox--checked' : ''
                }`}
              >
                {selected.has(option) && <Check size={14} strokeWidth={3} />}
              </span>
              <span className="dietary-option__label">{option}</span>
            </label>
          ))}

          {/* Other Option */}
          <div>
            <label
              className="dietary-option"
              onClick={() => setOtherChecked((prev) => !prev)}
            >
              <span
                className={`dietary-option__checkbox${
                  otherChecked ? ' dietary-option__checkbox--checked' : ''
                }`}
              >
                {otherChecked && <Check size={14} strokeWidth={3} />}
              </span>
              <span className="dietary-option__label">Other</span>
            </label>
            {otherChecked && (
              <input
                type="text"
                className="dietary-other-input"
                placeholder="Enter your dietary preference"
                value={otherText}
                onChange={(e) => setOtherText(e.target.value)}
              />
            )}
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="dietary-footer">
        <button className="dietary-save-btn" onClick={handleSave} disabled={saving}>
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );
}
