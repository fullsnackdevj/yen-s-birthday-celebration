
import React from 'react';

const BirthdayMessage: React.FC = () => {
  return (
    <div className="flex flex-col items-center text-center space-y-8 px-6 py-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="space-y-2">
        <h1 className="text-5xl md:text-7xl font-script text-yellow-500 drop-shadow-[0_2px_10px_rgba(234,179,8,0.3)]">
          Blessed Birthday Yen!
        </h1>
        <p className="text-xl font-light tracking-widest uppercase text-gray-400">
          From ICLC family
        </p>
      </div>

      <div className="max-w-md w-full border-t border-gray-800 pt-8 mt-4">
        <p className="text-yellow-200/80 font-serif italic text-2xl mb-4">
          3 John 1:2
        </p>
        <blockquote className="text-lg md:text-xl font-serif leading-relaxed text-gray-300 italic">
          “Dear friend, I pray that you may enjoy good health and that all may go well with you, even as your soul is getting along well.”
        </blockquote>
      </div>

      <div className="pt-10">
        <div className="inline-block px-4 py-2 rounded-full border border-gray-800 text-xs text-gray-500 uppercase tracking-widest">
          A Blessed Celebration
        </div>
      </div>
    </div>
  );
};

export default BirthdayMessage;
