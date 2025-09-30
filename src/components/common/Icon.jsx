import React from 'react';
import { colors } from '../../constants/colors';

const Icon = ({ 
  name, 
  size = 'medium', 
  color = colors.textLight,
  className = '',
  ...props 
}) => {
  const getIconStyles = () => {
    const sizeStyles = {
      small: { fontSize: '0.8rem' },
      medium: { fontSize: '1rem' },
      large: { fontSize: '1.2rem' }
    };

    return {
      ...sizeStyles[size],
      color: color,
      display: 'inline-block'
    };
  };

  const getIconContent = () => {
    const icons = {
      file: '📄',
      output: '📊',
      javascript: '🟨',
      react: '⚛️',
      reactNative: '📱',
      run: '▶️',
      console: '📊',
      preview: '👁️',
      device: '📱',
      success: '✅',
      error: '❌',
      warning: '⚠️',
      info: 'ℹ️'
    };

    return icons[name] || '?';
  };

  return (
    <span
      style={getIconStyles()}
      className={className}
      {...props}
    >
      {getIconContent()}
    </span>
  );
};

export default Icon;
