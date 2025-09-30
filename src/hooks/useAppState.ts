import { useAppContext } from '../context/AppContext';

// Simple hook for components to access specific state
export const useAppState = () => {
  const context = useAppContext();
  
  return {
    // Code state
    selectedLanguage: context.selectedLanguage,
    code: context.code,
    changeLanguage: context.changeLanguage,
    updateCode: context.updateCode,
    
    // Theme state
    isDark: context.isDark,
    toggleTheme: context.toggleTheme,
    
    // Execution state
    output: context.output,
    isExecuting: context.isExecuting,
    showFeedback: context.showFeedback,
    handleExecute: context.handleExecute,
    clearOutput: context.clearOutput
  };
};

// Simple hook for code-related state only
export const useCodeAppState = () => {
  const context = useAppContext();
  
  return {
    selectedLanguage: context.selectedLanguage,
    code: context.code,
    changeLanguage: context.changeLanguage,
    updateCode: context.updateCode
  };
};

// Simple hook for theme state only
export const useThemeAppState = () => {
  const context = useAppContext();
  
  return {
    isDark: context.isDark,
    toggleTheme: context.toggleTheme
  };
};

// Simple hook for execution state only
export const useExecutionAppState = () => {
  const context = useAppContext();
  
  return {
    output: context.output,
    isExecuting: context.isExecuting,
    showFeedback: context.showFeedback,
    handleExecute: context.handleExecute,
    clearOutput: context.clearOutput
  };
};
