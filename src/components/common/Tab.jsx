import React from 'react';
import { motion } from 'framer-motion';
import { colors } from '../../constants/colors';

const Tab = ({ 
  children, 
  active = false, 
  onClick, 
  type = 'file',
  className = '',
  ...props 
}) => {
  const getTabStyles = () => {
    const baseStyles = {
      display: 'flex',
      alignItems: 'center',
      gap: '0.4rem',
      padding: '0.4rem 0.8rem',
      background: colors.background,
      border: `1px solid ${colors.border}`,
      borderBottom: 'none',
      color: colors.textLight,
      fontSize: '0.8rem',
      fontWeight: '500',
      borderRadius: '4px 4px 0 0',
      minHeight: '32px',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      position: 'relative'
    };

    const activeStyles = {
      background: colors.background,
      color: colors.textWhite,
      borderColor: colors.border
    };

    // Type-specific border colors
    const typeStyles = {
      file: {},
      output: {},
      console: { borderLeft: `3px solid ${colors.console}` },
      preview: { borderLeft: `3px solid ${colors.preview}` },
      device: { borderLeft: `3px solid ${colors.device}` }
    };

    return {
      ...baseStyles,
      ...(active ? activeStyles : {}),
      ...typeStyles[type]
    };
  };

  return (
    <motion.div
      style={getTabStyles()}
      onClick={onClick}
      className={className}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Tab;
