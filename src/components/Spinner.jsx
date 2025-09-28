import React from 'react';

const Spinner = ({ size = "default" }) => {
  const sizes = {
    small: "h-4 w-4",
    default: "h-6 w-6",
    large: "h-8 w-8"
  };

  return (
    <div className={`animate-spin rounded-full border-2 border-gray-300 border-t-custom-accent ${sizes[size]}`}></div>
  );
};

export default Spinner;