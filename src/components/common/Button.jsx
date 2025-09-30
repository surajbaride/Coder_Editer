import React from 'react';
import { motion } from 'framer-motion';
import { colors, getThemeColors } from '../../constants/colors';

const Button = ({ 
  children, 
  onClick, 
  disabled = false, 
  variant = 'primary', 
  size = 'medium',
  className = '',
  glass = false,
  isDark = false,
  ...props 
}) => {
  const themeColors = getThemeColors(isDark);

  const getButtonStyles = () => {
    const baseStyles = {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      border: 'none',
      borderRadius: '8px',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'all 0.3s ease',
      fontWeight: '500',
      position: 'relative',
      backdropFilter: glass ? 'blur(10px)' : 'none',
      WebkitBackdropFilter: glass ? 'blur(10px)' : 'none'
    };

    // Size styles
    const sizeStyles = {
      small: { padding: '0.25rem 0.5rem', fontSize: '0.7rem', minHeight: '22px' },
      medium: { padding: '0.4rem 0.8rem', fontSize: '0.8rem', minHeight: '28px' },
      large: { padding: '0.6rem 1.2rem', fontSize: '0.9rem', minHeight: '32px' }
    };

    // Glass effect styles
    const glassStyles = glass ? {
      background: themeColors.glassBg,
      border: `1px solid ${themeColors.glassBorder}`,
      boxShadow: `0 8px 32px ${themeColors.glassShadow}`,
      color: themeColors.glassText
    } : {};

    // Variant styles
    const variantStyles = {
      primary: {
        background: glass ? themeColors.glassBg : colors.primary,
        color: glass ? themeColors.glassText : colors.textWhite,
        border: `1px solid ${glass ? themeColors.glassBorder : colors.primary}`,
        boxShadow: glass ? `0 4px 16px ${themeColors.glassShadow}` : 'none'
      },
      secondary: {
        background: glass ? 'transparent' : 'transparent',
        color: glass ? themeColors.glassTextSecondary : themeColors.textSecondary,
        border: `1px solid ${glass ? themeColors.glassBorder : themeColors.border}`,
        boxShadow: glass ? `0 4px 16px ${themeColors.glassShadow}` : 'none'
      },
      success: {
        background: glass ? themeColors.glassBg : colors.success,
        color: glass ? themeColors.glassText : colors.textWhite,
        border: `1px solid ${glass ? themeColors.glassBorder : colors.success}`,
        boxShadow: glass ? `0 4px 16px ${themeColors.glassShadow}` : 'none'
      },
      warning: {
        background: glass ? themeColors.glassBg : colors.warning,
        color: glass ? themeColors.glassText : colors.textWhite,
        border: `1px solid ${glass ? themeColors.glassBorder : colors.warning}`,
        boxShadow: glass ? `0 4px 16px ${themeColors.glassShadow}` : 'none'
      },
      executing: {
        background: glass ? themeColors.glassBg : colors.executing,
        color: glass ? themeColors.glassText : colors.textWhite,
        border: `1px solid ${glass ? themeColors.glassBorder : colors.executing}`,
        boxShadow: glass ? `0 4px 16px ${themeColors.glassShadow}` : 'none'
      }
    };

    return {
      ...baseStyles,
      ...sizeStyles[size],
      ...variantStyles[variant],
      ...glassStyles,
      opacity: disabled ? 0.6 : 1
    };
  };

  return (
    <motion.button
      style={getButtonStyles()}
      onClick={onClick}
      disabled={disabled}
      className={`${glass ? 'glass-effect' : ''} ${className}`}
      whileHover={!disabled ? { 
        scale: 1.02,
        boxShadow: glass ? `0 12px 40px ${themeColors.glassShadow}` : '0 4px 12px rgba(0, 0, 0, 0.15)'
      } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      animate={variant === 'executing' ? { scale: [1, 1.05, 1] } : {}}
      transition={{ duration: 0.3 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
