import React from 'react';

const Button = ({ 
  children, 
  onClick, 
  disabled = false, 
  variant = 'primary',
  size = 'md',
  icon = null,
  className = ''
}) => {
  const baseStyles = 'rounded-xl font-semibold transition-all flex items-center gap-2 justify-center btn-glow shadow-lg';
  
  const variants = {
    primary: 'bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-blue-500/50 text-white disabled:opacity-50 disabled:cursor-not-allowed',
    secondary: 'glass hover:bg-white text-gray-700 border border-blue-100 disabled:opacity-50 disabled:cursor-not-allowed',
    success: 'bg-gradient-to-r from-green-500 to-emerald-600 hover:shadow-green-500/50 text-white disabled:opacity-50 disabled:cursor-not-allowed',
    danger: 'bg-gradient-to-r from-red-500 to-pink-600 hover:shadow-red-500/50 text-white disabled:opacity-50 disabled:cursor-not-allowed',
    warning: 'bg-gradient-to-r from-orange-500 to-amber-600 hover:shadow-orange-500/50 text-white disabled:opacity-50 disabled:cursor-not-allowed',
    info: 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-cyan-500/50 text-white disabled:opacity-50 disabled:cursor-not-allowed'
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
