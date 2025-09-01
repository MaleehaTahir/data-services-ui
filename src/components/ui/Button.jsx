import React from 'react';

const Button = ({ 
  children, 
  onClick, 
  className = '', 
  type = 'button',
  disabled = false,
  ...props 
}) => {
  return (
    <button
      type={type}
      className={`btn ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
