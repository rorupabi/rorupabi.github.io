import { useEffect, useRef, useState } from 'react';

// Fades its content in once, the first time it scrolls into view.
const Reveal = ({ as: Tag = 'div', delay = 0, className = '', children }) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        setSeen(true);
        io.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={{ animationDelay: `${delay}ms`, animationPlayState: seen ? 'running' : 'paused' }}
      className={`fade-in ${className}`}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
