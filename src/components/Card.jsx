import React from 'react';

const Card = ({ children, className = "" }) => {
  return (
    <div className={`bg-white rounded-custom-lg shadow-custom-card border border-gray-200 ${className}`}>
      {children}
    </div>
  );
};

export default Card;