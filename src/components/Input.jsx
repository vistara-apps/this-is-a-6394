import React from 'react';

const Input = ({ type = "text", placeholder, value, onChange, className = "" }) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`w-full px-4 py-3 border border-gray-300 rounded-custom-md focus:outline-none focus:ring-2 focus:ring-custom-accent focus:border-transparent transition-all duration-200 ${className}`}
    />
  );
};

export default Input;