import React from 'react';

const AtomicLoader = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-tr from-blue-100 to bg-indigo-200">
      <div className="relative w-32 h-32">
        {/* Central nucleus */}
        <div className="absolute top-1/2 left-1/2 w-6 h-6 bg-blue-900 rounded-full transform -translate-x-1/2 -translate-y-1/2 z-10" />

        {/* Orbiting electrons */}
        {[0, 120, 240].map((angle, index) => (
          <div
            key={index}
            className="absolute top-1/2 left-1/2 w-0 h-0"
            style={{
              animation: `spin 3s linear infinite`,
              transformOrigin: 'center',
              animationDelay: `${index * 0.2}s`,
            }}
          >
            <div
              className="w-3 h-3 bg-blue-500 rounded-full"
              style={{
                transform: `rotate(${angle}deg) translate(40px)`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AtomicLoader;