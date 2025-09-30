import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Editor } from '@monaco-editor/react';
import { useCodeAppState, useExecutionAppState, useThemeAppState } from '../hooks/useAppState';
import { LANGUAGE_CONFIG } from '../utils/constants';
import './CodeEditor.css';

// Simple interface for beginners
interface CodeEditorProps {
  // No props needed - using state management hooks
}

const CodeEditor: React.FC<CodeEditorProps> = () => {
  // Use state management hooks
  const { selectedLanguage, code, updateCode } = useCodeAppState();
  const { isExecuting, handleExecute } = useExecutionAppState();
  const { isDark } = useThemeAppState();
  const editorRef = useRef<any>(null);

  // Simple function to get language config
  const getLanguageConfig = (lang: string) => {
    return LANGUAGE_CONFIG[lang as keyof typeof LANGUAGE_CONFIG] || LANGUAGE_CONFIG.javascript;
  };

  // Simple editor setup
  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor;
    // Add Ctrl+Enter shortcut
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      handleExecute(code, selectedLanguage);
    });
  };

  // Simple key handler
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.ctrlKey && e.key === 'Enter') {
      handleExecute(code, selectedLanguage);
    }
  };

  return (
    <motion.div 
      className="code-editor-container"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Beautiful Header */}
      <div className="editor-header">
        <div className="file-tabs">
          <div className="file-tab active">
            <span className="file-icon">📄</span>
            <span className="file-name">{getLanguageConfig(selectedLanguage).file}</span>
          </div>
        </div>
        <motion.button
          className={`execute-button ${isExecuting ? 'executing' : ''}`}
          onClick={() => handleExecute(code, selectedLanguage)}
          disabled={isExecuting}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={isExecuting ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 0.2 }}
        >
          {isExecuting ? (
            <>
              <span className="spinner"></span>
              Running...
            </>
          ) : (
            <>
              ▶️ Run
            </>
          )}
        </motion.button>
      </div>
      
      {/* Beautiful Editor */}
      <div className="editor-wrapper" onKeyDown={handleKeyDown}>
        <Editor
          height="100%"
          language={getLanguageConfig(selectedLanguage).monaco}
          value={code}
          onChange={(value) => updateCode(value || '')}
          onMount={handleEditorDidMount}
          theme={isDark ? "vs-dark" : "vs-light"}
          options={{
            fontSize: 16,
            lineNumbers: 'on',
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            wordWrap: 'on',
            cursorSmoothCaretAnimation: 'on',
            smoothScrolling: true,
            renderWhitespace: 'selection',
            selectOnLineNumbers: true,
            roundedSelection: false,
            readOnly: false,
            cursorStyle: 'line',
            mouseWheelZoom: true,
            contextmenu: true,
            folding: true,
            foldingStrategy: 'indentation',
            showFoldingControls: 'always',
            unfoldOnClickAfterEndOfLine: false,
            bracketPairColorization: { enabled: true },
            guides: {
              bracketPairs: true,
              indentation: true
            }
          }}
        />
      </div>
      
      {/* Beautiful Footer */}
      <div className="editor-footer">
        <span className="language-info">
          {getLanguageConfig(selectedLanguage).icon} {selectedLanguage.toUpperCase()}
        </span>
        <span className="shortcut-info">Ctrl+Enter to run</span>
      </div>
    </motion.div>
  );
};

export default CodeEditor;