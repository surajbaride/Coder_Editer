import React from 'react';
import { colors } from '../../constants/colors';

const Input = ({ 
  value, 
  onChange, 
  placeholder = '', 
  type = 'text',
  disabled = false,
  className = '',
  ...props 
}) => {
  const inputStyles = {
    width: '100%',
    padding: '0.5rem',
    background: colors.background,
    border: `1px solid ${colors.border}`,
    borderRadius: '4px',
    color: colors.text,
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'all 0.2s ease',
    opacity: disabled ? 0.6 : 1,
    cursor: disabled ? 'not-allowed' : 'text'
  };

  const handleFocus = (e) => {
    e.target.style.borderColor = colors.primary;
  };

  const handleBlur = (e) => {
    e.target.style.borderColor = colors.border;
  };

  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      style={inputStyles}
      className={className}
      onFocus={handleFocus}
      onBlur={handleBlur}
      {...props}
    />
  );
};

export default Input;
