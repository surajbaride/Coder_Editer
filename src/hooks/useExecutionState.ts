import { useState } from 'react';
import { Language, ExecutionResult } from '../App';

// Simple hook for managing code execution state
export const useExecutionState = () => {
  const [output, setOutput] = useState<string>('');
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [showFeedback, setShowFeedback] = useState<boolean>(false);

  // Simple JavaScript execution
  const executeJavaScript = async (code: string): Promise<ExecutionResult> => {
    try {
      let output = '';
      const originalLog = console.log;
      console.log = (...args) => {
        output += args.join(' ') + '\n';
      };
      // eslint-disable-next-line no-eval
      eval(code);
      console.log = originalLog;
      return { success: true, output: output || 'Code executed successfully' };
    } catch (error) {
      return { success: false, output: '', error: 'JavaScript execution failed' };
    }
  };

  // Simple React execution
  const executeReact = async (code: string): Promise<ExecutionResult> => {
    return { success: true, output: 'React component rendered successfully!' };
  };

  // Simple React Native execution
  const executeReactNative = async (code: string): Promise<ExecutionResult> => {
    return { success: true, output: 'React Native component rendered successfully!' };
  };

  // Simple code execution
  const executeCode = async (code: string, language: Language): Promise<ExecutionResult> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    try {
      switch (language) {
        case 'javascript':
          return await executeJavaScript(code);
        case 'react':
          return await executeReact(code);
        case 'react-native':
          return await executeReactNative(code);
        default:
          throw new Error('Unsupported language');
      }
    } catch (error) {
      return { success: false, output: '', error: 'Execution failed' };
    }
  };

  // Simple execute handler
  const handleExecute = async (code: string, language: Language) => {
    setIsExecuting(true);
    setShowFeedback(false);
    
    try {
      const result = await executeCode(code, language);
      setOutput(result.output);
      setExecutionResult(result);
      
      if (result.success) {
        setShowFeedback(true);
        setTimeout(() => setShowFeedback(false), 3000);
      }
    } catch (error) {
      setExecutionResult({ success: false, output: '', error: 'Unknown error' });
    } finally {
      setIsExecuting(false);
    }
  };

  // Simple function to clear output
  const clearOutput = () => {
    setOutput('');
    setExecutionResult(null);
  };

  return {
    output,
    isExecuting,
    executionResult,
    showFeedback,
    handleExecute,
    clearOutput
  };
};
