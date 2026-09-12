import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const labelRef = useRef(null);
  const [cursorState, setCursorState] = useState(''); // '', 'reveal', 'enter', 'hover'

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
    };

    const handleMouseOver = (e) => {
      const target = e.target.closest('[data-cursor], button, a');
      if (!target) {
        setCursorState('');
        return;
      }
      const mode = target.getAttribute('data-cursor');
      if (mode === 'reveal') {
        setCursorState('reveal');
      } else if (mode === 'enter') {
        setCursorState('enter');
      } else {
        setCursorState('hover');
      }
    };

    const handleMouseOut = (e) => {
      if (!e.relatedTarget || !e.relatedTarget.closest('[data-cursor], button, a')) {
        setCursorState('');
      }
    };

    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseout', handleMouseOut, { passive: true });

    let raf;
    const tick = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        className={`cursor-ring ${cursorState ? `is-${cursorState}` : ''}`}
      >
        <span ref={labelRef} className="cursor-text">
          {cursorState === 'reveal' ? 'REVEAL' : cursorState === 'enter' ? 'ENTER' : ''}
        </span>
      </div>
      <div
        ref={dot}
        className={`cursor-dot ${cursorState ? `is-${cursorState}` : ''}`}
      />
    </>
  );
}

