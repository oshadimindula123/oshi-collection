import { useEffect, useState } from 'react';

export const Toast = ({ message, duration = 2500, onClose }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 10);
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 400);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div 
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 bg-noir text-ivory font-body font-light text-[11px] tracking-wider px-7 py-3.5 z-1000 transition-all duration-400 whitespace-nowrap border-b-2 border-gold ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
    >
      {message}
    </div>
  );
};
