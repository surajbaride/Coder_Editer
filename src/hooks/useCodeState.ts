import { useState } from 'react';
import { Language } from '../App';
import { DEFAULT_CODE } from '../utils/constants';

// Simple hook for managing code state
export const useCodeState = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('javascript');
  const [code, setCode] = useState<string>('');

  // Simple function to get default code for each language
  const getDefaultCode = (language: Language): string => {
    return DEFAULT_CODE[language] || '';
  };

  // Simple function to change language and reset code
  const changeLanguage = (language: Language) => {
    setSelectedLanguage(language);
    setCode(getDefaultCode(language));
  };

  // Simple function to update code
  const updateCode = (newCode: string) => {
    setCode(newCode);
  };

  return {
    selectedLanguage,
    code,
    changeLanguage,
    updateCode,
    getDefaultCode
  };
};
