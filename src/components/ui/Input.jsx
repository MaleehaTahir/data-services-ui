import React from 'react';

const Input = ({ 
  type = 'text',
  value,
  onChange,
  placeholder,
  className = '',
  name,
  ...props 
}) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`input ${className}`}
      name={name}
      {...props}
    />
  );
};

export default Input;
