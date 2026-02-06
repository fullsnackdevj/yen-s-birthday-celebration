
import React, { useMemo } from 'react';

const Confetti: React.FC = () => {
  const pieces = useMemo(() => {
    const colors = ['#f43f5e', '#fbbf24', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];
    return Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + '%',
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 3 + 's',
      duration: Math.random() * 2 + 2 + 's',
      size: Math.random() * 8 + 4 + 'px',
      shape: Math.random() > 0.5 ? '50%' : '0%' // Circle or Square
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            backgroundColor: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: p.size,
            height: p.size,
            borderRadius: p.shape
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;
