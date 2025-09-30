import React from 'react';
import { useCodeAppState, useExecutionAppState } from '../hooks/useAppState';

// Simple example component showing how to use state management
const SimpleCodeEditor: React.FC = () => {
  // Get only the state you need
  const { selectedLanguage, code, changeLanguage, updateCode } = useCodeAppState();
  const { isExecuting, handleExecute } = useExecutionAppState();

  // Simple handlers
  const handleCodeChange = (newCode: string) => {
    updateCode(newCode);
  };

  const handleLanguageChange = (language: 'javascript' | 'react' | 'react-native') => {
    changeLanguage(language);
  };

  const handleRun = async () => {
    await handleExecute(code, selectedLanguage);
  };

  return (
    <div>
      <h3>Simple Code Editor</h3>
      <div>
        <label>Language: </label>
        <select 
          value={selectedLanguage} 
          onChange={(e) => handleLanguageChange(e.target.value as any)}
        >
          <option value="javascript">JavaScript</option>
          <option value="react">React</option>
          <option value="react-native">React Native</option>
        </select>
      </div>
      
      <div>
        <textarea
          value={code}
          onChange={(e) => handleCodeChange(e.target.value)}
          rows={10}
          cols={50}
          placeholder="Enter your code here..."
        />
      </div>
      
      <div>
        <button 
          onClick={handleRun} 
          disabled={isExecuting}
        >
          {isExecuting ? 'Running...' : 'Run Code'}
        </button>
      </div>
    </div>
  );
};

export default SimpleCodeEditor;
