import React from 'react';
import { useCodeAppState, useThemeAppState } from '../hooks/useAppState';
import { LANGUAGE_CONFIG } from '../utils/constants';
import './LanguageSelector.css';

// Simple interface for beginners
interface LanguageSelectorProps {
  // No props needed - using state management hooks
}

const LanguageSelector: React.FC<LanguageSelectorProps> = () => {
  // Use state management hooks
  const { selectedLanguage, changeLanguage } = useCodeAppState();
  const { isDark } = useThemeAppState();
  
  // Simple languages array using constants
  const languages = Object.entries(LANGUAGE_CONFIG).map(([key, config]) => ({
    value: key,
    label: config.label,
    icon: config.icon
  }));

  return (
    <div className="language-selector">
      {languages.map((language) => (
        <button
          key={language.value}
          className={`language-button ${selectedLanguage === language.value ? 'active' : ''}`}
          onClick={() => changeLanguage(language.value as any)}
          data-language={language.value}
        >
          <span className="language-icon">{language.icon}</span>
          <span className="language-label">{language.label}</span>
        </button>
      ))}
    </div>
  );
};

export default LanguageSelector;