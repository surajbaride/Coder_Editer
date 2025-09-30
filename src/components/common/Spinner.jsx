import React from 'react';
import { colors } from '../../constants/colors';

const Spinner = ({ size = 'small', color = colors.primary }) => {
  const getSpinnerStyles = () => {
    const sizeStyles = {
      small: { width: '12px', height: '12px' },
      medium: { width: '16px', height: '16px' },
      large: { width: '20px', height: '20px' }
    };

    return {
      ...sizeStyles[size],
      border: `2px solid ${colors.border}`,
      borderTop: `2px solid ${color}`,
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    };
  };

  return (
    <div
      style={getSpinnerStyles()}
      className="spinner"
    />
  );
};

export default Spinner;
