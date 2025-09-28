import React from 'react';
import { AlertCircle } from 'lucide-react';

const Alert = ({ children, variant = "default" }) => {
  const variants = {
    default: "bg-blue-50 border-blue-200 text-blue-800",
    destructive: "bg-red-50 border-red-200 text-red-800"
  };

  return (
    <div className={`p-4 rounded-custom-md border ${variants[variant]} flex items-start gap-3`}>
      <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
      <div className="text-sm">{children}</div>
    </div>
  );
};

export default Alert;