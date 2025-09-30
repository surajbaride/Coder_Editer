// String constants for the entire app
export const strings = {
  // App titles and headers
  appTitle: 'Code Editor',
  codeEditor: 'Code Editor',
  output: 'Output',
  
  // File names
  mainJs: 'main.js',
  appJsx: 'App.jsx',
  appJs: 'App.js',
  
  // Language labels
  javascript: 'JavaScript',
  react: 'React.js',
  reactNative: 'React Native',
  
  // Language icons
  jsIcon: '🟨',
  reactIcon: '⚛️',
  reactNativeIcon: '📱',
  fileIcon: '📄',
  outputIcon: '📊',
  
  // Button texts
  run: 'Run',
  running: 'Running...',
  console: 'Console',
  preview: 'Preview',
  device: 'Device',
  
  // Messages
  codeExecuted: 'Code executed successfully',
  reactRendered: 'React component rendered successfully! Check the preview pane.',
  reactNativeRendered: 'React Native component rendered successfully! Check the device preview.',
  executionSuccess: '=== Code Execution Successful ===',
  outputHere: 'Output will appear here',
  clickRunJs: 'Click "Run" to execute your JavaScript code',
  clickRunReact: 'Click "Run" to see your React component preview',
  clickRunRn: 'Click "Run" to see your React Native app on the device',
  
  // Shortcuts
  ctrlEnter: 'Ctrl+Enter to run',
  
  // Default code
  defaultJs: `// JavaScript Code Editor
let age = 18;
let accessAllowed = (age >= 18) ? true : false;
alert(accessAllowed);`,
  
  defaultReact: `import React from 'react';

function App() {
  return (
    <div>
      <h1>Hello React!</h1>
      <p>Welcome to React.js</p>
    </div>
  );
}

export default App;`,
  
  defaultReactNative: `import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello React Native!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});`,
  
  // Error messages
  jsError: 'JavaScript execution failed',
  executionFailed: 'Execution failed',
  unknownError: 'Unknown error',
  unsupportedLanguage: 'Unsupported language',
  
  // Preview content
  reactPreviewTitle: 'React Component Preview',
  helloReact: 'Hello React!',
  welcomeReact: 'Welcome to React.js',
  
  // Empty states
  emptyIcon: '📊',
  emptyTitle: 'Output will appear here'
};
