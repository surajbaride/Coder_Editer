import React, { createContext, useContext, ReactNode } from 'react';
import { useCodeState } from '../hooks/useCodeState';
import { useThemeState } from '../hooks/useThemeState';
import { useExecutionState } from '../hooks/useExecutionState';
import { Language } from '../App';

// Simple context interface
interface AppContextType {
  // Code state
  selectedLanguage: Language;
  code: string;
  changeLanguage: (language: Language) => void;
  updateCode: (code: string) => void;
  
  // Theme state
  isDark: boolean;
  toggleTheme: () => void;
  
  // Execution state
  output: string;
  isExecuting: boolean;
  showFeedback: boolean;
  handleExecute: (code: string, language: Language) => Promise<void>;
  clearOutput: () => void;
}

// Create context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Simple provider component
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const codeState = useCodeState();
  const themeState = useThemeState();
  const executionState = useExecutionState();

  const value: AppContextType = {
    // Code state
    selectedLanguage: codeState.selectedLanguage,
    code: codeState.code,
    changeLanguage: codeState.changeLanguage,
    updateCode: codeState.updateCode,
    
    // Theme state
    isDark: themeState.isDark,
    toggleTheme: themeState.toggleTheme,
    
    // Execution state
    output: executionState.output,
    isExecuting: executionState.isExecuting,
    showFeedback: executionState.showFeedback,
    handleExecute: executionState.handleExecute,
    clearOutput: executionState.clearOutput
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Simple hook to use the context
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
