import { useEffect, useState } from 'react';

export const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [ringPos, setRingPos] = useState({ x: 0, y: 0 });
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0;

    const handleMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      setMousePos({ x: mx, y: my });
    };

    const animateCursor = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      setRingPos({ x: rx, y: ry });
      requestAnimationFrame(animateCursor);
    };

    document.addEventListener('mousemove', handleMouseMove);
    animateCursor();

    const handleMouseEnter = () => setIsExpanded(true);
    const handleMouseLeave = () => setIsExpanded(false);

    const interactiveElements = document.querySelectorAll('a, button, .cursor-interactive');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div 
        className="fixed w-2 h-2 bg-noir rounded-full pointer-events-none z-[9999] transition-transform duration-100"
        style={{ transform: `translate(${mousePos.x - 4}px, ${mousePos.y - 4}px)` }}
      />
      <div 
        className={`fixed w-9 h-9 border border-gold rounded-full pointer-events-none z-[9998] transition-all duration-200 ${isExpanded ? 'w-14 h-14 opacity-50' : ''}`}
        style={{ transform: `translate(${ringPos.x - 18}px, ${ringPos.y - 18}px)` }}
      />
    </>
  );
};
