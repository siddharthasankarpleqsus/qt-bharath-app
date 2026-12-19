import React from 'react';

export function QTBharathLogo({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center select-none shrink-0 overflow-hidden ${className}`}
    >
      <img
        src="/assets/aistudio/Blue_White_Bold_UI_UX_Fashion_Collection_Poster_1c88fc26.png"
        alt="QT-BHARATH Logo"
        className="absolute left-1/2 top-1/2 w-[213.14%] h-[301.49%] max-w-none max-h-none pointer-events-none"
        style={{ transform: 'translate(-26.13%, -37.5%)' }}
      />
    </div>
  );
}

