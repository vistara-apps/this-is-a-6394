import React from 'react';

const Button = ({ 
  children, 
  onClick, 
  variant = "default", 
  disabled = false, 
  className = "" 
}) => {
  const baseClasses = "px-6 py-3 rounded-custom-md font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    default: "bg-custom-accent text-white hover:bg-blue-700 focus:ring-custom-accent disabled:bg-gray-400",
    outline: "border border-custom-accent text-custom-accent hover:bg-custom-accent hover:text-white focus:ring-custom-accent",
    destructive: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;