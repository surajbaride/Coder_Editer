// Simple constants for the app
export const LANGUAGE_CONFIG = {
  javascript: {
    label: 'JavaScript',
    icon: '🟨',
    file: 'main.js',
    monaco: 'javascript'
  },
  react: {
    label: 'React.js',
    icon: '⚛️',
    file: 'App.jsx',
    monaco: 'typescript'
  },
  'react-native': {
    label: 'React Native',
    icon: '📱',
    file: 'App.js',
    monaco: 'typescript'
  }
} as const;

export const DEFAULT_CODE = {
  javascript: `// JavaScript Code
let age = 18;
let accessAllowed = (age >= 18) ? true : false;
alert(accessAllowed);`,
  
  react: `import React from 'react';

function App() {
  return (
    <div>
      <h1>Hello React!</h1>
      <p>Welcome to React.js</p>
    </div>
  );
}

export default App;`,
  
  'react-native': `import React from 'react';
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
});`
} as const;
