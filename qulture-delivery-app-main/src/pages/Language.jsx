import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Check } from 'lucide-react';
import { getLanguagePreference, updateLanguagePreference } from '../services/userService';
import './styles/Language.css';

const languages = [
  { id: 'en', name: 'English', flag: '🇬🇧' },
  { id: 'th', name: 'Thai', flag: '🇹🇭' },
  { id: 'zh', name: 'Chinese', flag: '🇨🇳' },
  { id: 'ja', name: 'Japanese', flag: '🇯🇵' },
  { id: 'ko', name: 'Korean', flag: '🇰🇷' },
];

function LanguageRow({ flag, name, isSelected, onSelect }) {
  return (
    <button className="language-row" type="button" onClick={onSelect}>
      <span className="language-row__flag">{flag}</span>
      <span className="language-row__name">{name}</span>
      {isSelected && (
        <span className="language-row__check">
          <Check size={20} strokeWidth={2.5} />
        </span>
      )}
    </button>
  );
}

export default function Language() {
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState('en');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getLanguagePreference()
      .then(({ data }) => {
        if (data?.language) setSelectedId(data.language);
      })
      .catch(() => {}); // silently fall back to 'en'
  }, []);

  const selectedLang = languages.find((l) => l.id === selectedId) || languages[0];
  const otherLangs = languages.filter((l) => l.id !== selectedId);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateLanguagePreference(selectedId);
    } catch {
      // non-blocking — preference still reflected locally
    } finally {
      setSaving(false);
    }
    navigate(-1);
  };

  return (
    <div className="language-page">
      {/* Nav Bar */}
      <div className="language-navbar">
        <button
          className="language-navbar__back"
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
        <span className="language-navbar__title">Language</span>
      </div>

      {/* Body */}
      <div className="language-body">
        {/* Selected Language */}
        <div className="language-section">
          <h3 className="language-section__title">Selected Language</h3>
          <LanguageRow
            flag={selectedLang.flag}
            name={selectedLang.name}
            isSelected
          />
        </div>

        {/* All Languages */}
        <div className="language-section">
          <h3 className="language-section__title">All Languages</h3>
          {otherLangs.map((lang) => (
            <LanguageRow
              key={lang.id}
              flag={lang.flag}
              name={lang.name}
              isSelected={false}
              onSelect={() => setSelectedId(lang.id)}
            />
          ))}
        </div>
      </div>

      {/* Save Button */}
      <div className="language-footer">
        <button className="language-save-btn" onClick={handleSave} disabled={saving}>
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );
}
