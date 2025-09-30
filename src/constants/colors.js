// Color constants for the entire app
export const colors = {
  // Light theme colors (default)
  light: {
    // Main theme colors
    background: '#fff8e1',
    backgroundDark: '#fff3cc',
    border: '#efe1b3',
    text: '#222222',
    textLight: '#4f4f4f',
    textWhite: '#ffffff',
    
    // Glass effect colors
    glassBg: 'rgba(255, 255, 255, 0.1)',
    glassBorder: 'rgba(255, 255, 255, 0.2)',
    glassShadow: 'rgba(0, 0, 0, 0.1)',
    glassText: '#222222',
    glassTextSecondary: '#4f4f4f',
    
    // Border colors
    borderLight: '#efe1b3',
    borderDark: '#e9dbab',
    
    // Text colors
    textPrimary: '#222222',
    textSecondary: '#4f4f4f',
    textMuted: '#7a7a7a',
    textError: '#f48771',
    textSuccess: '#f4d35e'
  },
  
  // Dark theme colors
  dark: {
    // Main theme colors
    background: '#1a1a1a',
    backgroundDark: '#2d2d2d',
    border: '#404040',
    text: '#ffffff',
    textLight: '#cccccc',
    textWhite: '#ffffff',
    
    // Glass effect colors
    glassBg: 'rgba(0, 0, 0, 0.2)',
    glassBorder: 'rgba(255, 255, 255, 0.1)',
    glassShadow: 'rgba(0, 0, 0, 0.3)',
    glassText: '#ffffff',
    glassTextSecondary: '#cccccc',
    
    // Border colors
    borderLight: '#404040',
    borderDark: '#333333',
    
    // Text colors
    textPrimary: '#ffffff',
    textSecondary: '#cccccc',
    textMuted: '#999999',
    textError: '#f48771',
    textSuccess: '#f4d35e'
  },
  
  // File type colors (same for both themes)
  js: '#f7df1e',        // Yellow for JavaScript
  jsx: '#61dafb',       // Blue for React
  ts: '#3178c6',        // Dark blue for TypeScript
  tsx: '#61dafb',       // Light blue for React TypeScript
  
  // Output tab colors
  console: '#f4d35e',   // Golden/yellow for console
  preview: '#2196F3',   // Blue for preview
  device: '#FF9800',    // Orange for device
  
  // Language colors
  javascript: '#f7df1e', // Yellow
  react: '#61dafb',     // Blue
  reactNative: '#00d4aa', // Teal
  
  // Button colors
  primary: '#f2c94c',   // Soft gold
  primaryHover: '#e6b93a',
  success: '#f4d35e',   // Golden
  warning: '#FF9800',   // Orange
  error: '#f48771',     // Red
  
  // Status colors
  executing: '#d67e00', // Orange for executing
  successBg: 'rgba(244, 211, 94, 0.08)',
  successBorder: 'rgba(244, 211, 94, 0.25)',
  
  // Transparent colors
  transparent: 'transparent',
  overlay: 'rgba(0, 0, 0, 0.5)'
};

// Helper function to get theme colors
export const getThemeColors = (isDark = false) => {
  return isDark ? colors.dark : colors.light;
};
