import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCodeAppState, useExecutionAppState, useThemeAppState } from '../hooks/useAppState';
import ReactNativeDevice from './ReactNativeDevice';
import './OutputPane.css';

// Simple interface for beginners
interface OutputPaneProps {
  // No props needed - using state management hooks
}

const OutputPane: React.FC<OutputPaneProps> = () => {
  // Use state management hooks
  const { selectedLanguage, code } = useCodeAppState();
  const { output } = useExecutionAppState();
  const { isDark } = useThemeAppState();
  const [activeTab, setActiveTab] = useState<'output' | 'preview'>('output');

  // Simple tab switching
  useEffect(() => {
    if (selectedLanguage === 'react' || selectedLanguage === 'react-native') {
      setActiveTab('preview');
    } else {
      setActiveTab('output');
    }
  }, [selectedLanguage]);

  // Simple function to render output
  const renderOutput = () => {
    if (output) {
      return (
        <motion.div 
          className="success-output"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="output-result">
            <pre className="output-content">{output}</pre>
            <div className="execution-success">
              === Code Execution Successful ===
            </div>
          </div>
        </motion.div>
      );
    }

    return (
      <motion.div 
        className="empty-output"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="empty-icon">📊</div>
        <p>Output will appear here</p>
        <p className="empty-hint">
          {selectedLanguage === 'javascript' && 'Click "Run" to execute your JavaScript code'}
          {selectedLanguage === 'react' && 'Click "Run" to see your React component preview'}
          {selectedLanguage === 'react-native' && 'Click "Run" to see your React Native app on the device'}
        </p>
      </motion.div>
    );
  };

  // Simple function to render preview
  const renderPreview = () => {
    if (selectedLanguage === 'react') {
      return (
        <motion.div 
          className="react-preview"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="preview-content">
            <h3>React Component Preview</h3>
            <div className="preview-frame">
              <div className="preview-component">
                <h1>Hello React!</h1>
                <p>Welcome to React.js</p>
              </div>
            </div>
          </div>
        </motion.div>
      );
    }

    if (selectedLanguage === 'react-native') {
      return (
        <motion.div 
          className="react-native-preview"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <ReactNativeDevice code={code} isDark={isDark} />
        </motion.div>
      );
    }

    return null;
  };

  return (
    <motion.div 
      className="output-pane-container"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Beautiful Header */}
      <div className="output-header">
        <div className="output-tabs">
          <div className="output-tab active" data-output-type="console">
            <span className="output-icon">📊</span>
            <span className="output-label">Output</span>
          </div>
        </div>
        {(selectedLanguage === 'react' || selectedLanguage === 'react-native') && (
          <div className="view-tabs">
            <button
              className={`tab-button ${activeTab === 'output' ? 'active' : ''}`}
              onClick={() => setActiveTab('output')}
              data-tab-type="console"
            >
              Console
            </button>
            <button
              className={`tab-button ${activeTab === 'preview' ? 'active' : ''}`}
              onClick={() => setActiveTab('preview')}
              data-tab-type={selectedLanguage === 'react' ? 'preview' : 'device'}
            >
              {selectedLanguage === 'react' ? 'Preview' : 'Device'}
            </button>
          </div>
        )}
      </div>

      {/* Beautiful Content */}
      <div className="output-content">
        <AnimatePresence mode="wait">
          {activeTab === 'output' ? (
            <motion.div
              key="output"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="output-tab-content"
            >
              {renderOutput()}
            </motion.div>
          ) : (
            <motion.div
              key="preview"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="preview-tab-content"
            >
              {renderPreview()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default OutputPane;