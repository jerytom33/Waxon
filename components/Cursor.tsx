import React, { useState, useEffect } from 'react';

const Cursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).getPropertyValue('cursor') === 'pointer'
      );
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const smallCursorStyle: React.CSSProperties = {
    transform: `translate(${position.x}px, ${position.y}px) scale(${isPointer ? 2 : 1})`,
  };
  
  const largeCursorStyle: React.CSSProperties = {
    transform: `translate(${position.x - 15}px, ${position.y - 15}px)`,
    opacity: isPointer ? 0.5 : 1,
  };

  return (
    <>
      <div className="cursor cursor--large" style={largeCursorStyle} />
      <div className="cursor cursor--small" style={smallCursorStyle} />
    </>
  );
};

export default Cursor;
