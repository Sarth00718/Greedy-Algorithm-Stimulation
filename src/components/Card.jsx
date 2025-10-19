import React from 'react';

const Card = ({ 
  children, 
  title = null, 
  className = '',
  padding = 'p-8'
}) => {
  return (
    <div className={`card-modern ${padding} ${className}`}>
      {title && (
        <h2 className="text-2xl font-bold text-gray-800 mb-6">{title}</h2>
      )}
      {children}
    </div>
  );
};

export default Card;
