import React from 'react';

const PageHeader = ({ title, description }) => {
  return (
    <div className="text-center py-12 animate-fade-in">
      <h1 className="text-5xl font-bold text-gray-900 mb-6">{title}</h1>
      {description && (
        <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">{description}</p>
      )}
    </div>
  );
};

export default PageHeader;
