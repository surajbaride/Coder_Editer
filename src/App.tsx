import React from 'react';
import { motion } from 'framer-motion';
import CodeEditor from './components/CodeEditor';
import OutputPane from './components/OutputPane';
import LanguageSelector from './components/LanguageSelector';
import CompletionFeedback from './components/CompletionFeedback';
import Button from './components/common/Button';
import { AppProvider, useAppContext } from './context/AppContext';
import './App.css';

// Simple types
export type Language = 'javascript' | 'react' | 'react-native';

export interface ExecutionResult {
  success: boolean;
  output: string;
  error?: string;
}

// Main app component that uses context
const AppContent: React.FC = () => {
  // Use context for state management
  const { isDark, showFeedback, toggleTheme } = useAppContext();

  return (
    <div className="app">
      <motion.div 
        className="app-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>Code Editor</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <LanguageSelector />
          <Button
            onClick={toggleTheme}
            variant="secondary"
            isDark={isDark}
            size="medium"
            style={{ minWidth: '40px', padding: '0.5rem' }}
          >
            {isDark ? '☀️' : '🌙'}
          </Button>
        </div>
      </motion.div>

      <div className="app-content">
        <motion.div 
          className="editor-pane"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <CodeEditor />
        </motion.div>

        <motion.div 
          className="output-pane"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <OutputPane />
        </motion.div>

        {showFeedback && (
          <CompletionFeedback isDark={isDark} />
        )}
      </div>
    </div>
  );
};

// Main App component with provider
const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;