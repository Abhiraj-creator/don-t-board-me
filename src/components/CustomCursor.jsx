import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const cursorRingRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = cursorRingRef.current;
    if (!cursor || !ring) return;

    // Use quickTo for high-performance following
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.15, ease: 'power2.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.15, ease: 'power2.out' });
    const ringXTo = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power2.out' });
    const ringYTo = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power2.out' });

    const handleMouseMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
      ringXTo(e.clientX);
      ringYTo(e.clientY);
    };

    // Event delegation for interactive elements (handles React Router page changes)
    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, .interactive, input, textarea')) {
        gsap.to(ring, { scale: 1.8, opacity: 0.5, duration: 0.3, overwrite: 'auto' });
        gsap.to(cursor, { scale: 1.5, duration: 0.3, overwrite: 'auto' });
      }
    };

    const handleMouseOut = (e) => {
      if (e.target.closest('a, button, .interactive, input, textarea')) {
        gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3, overwrite: 'auto' });
        gsap.to(cursor, { scale: 1, duration: 0.3, overwrite: 'auto' });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    // Hide on mobile devices
    const mq = window.matchMedia('(max-width: 768px)');
    if (mq.matches) {
      cursor.style.display = 'none';
      ring.style.display = 'none';
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="custom-cursor" />
      <div ref={cursorRingRef} className="custom-cursor-ring" />
    </>
  );
};

export default CustomCursor;
