import React from 'react';

// Card accepts an optional onClick to make the whole card interactive.
// Uses a div with role="button" and tabIndex for keyboard accessibility
// (buttons are nested inside so we avoid nesting <button> elements).
const Card = ({ icon, title, bgColor, iconColor, buttonColor, onClick }) => {
  const handleKeyDown = (e) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm hover:shadow-md flex flex-col items-center text-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <div className={`${bgColor} ${iconColor} w-16 h-16 rounded-full flex items-center justify-center mb-4`}>
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
      <button type="button" className={`${buttonColor} font-medium px-6 py-2 rounded-lg`}>
        Start Preparing
      </button>
    </div>
  );
};

export default Card;
