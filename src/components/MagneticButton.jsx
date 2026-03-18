import { useRef, useEffect } from 'react';
import gsap from 'gsap';

const MagneticButton = ({ children, className = '', href = '#', strength = 0.3 }) => {
  const btnRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const xTo = gsap.quickTo(btn, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    const yTo = gsap.quickTo(btn, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    const textXTo = gsap.quickTo(textRef.current, 'x', { duration: 0.4, ease: 'power3.out' });
    const textYTo = gsap.quickTo(textRef.current, 'y', { duration: 0.4, ease: 'power3.out' });

    const handleMouseMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;

      xTo(dx * strength);
      yTo(dy * strength);
      textXTo(dx * strength * 0.5);
      textYTo(dy * strength * 0.5);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
      textXTo(0);
      textYTo(0);
    };

    btn.addEventListener('mousemove', handleMouseMove);
    btn.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      btn.removeEventListener('mousemove', handleMouseMove);
      btn.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);

  return (
    <a ref={btnRef} href={href} className={`magnetic-btn ${className} interactive`}>
      <span ref={textRef} className="magnetic-btn__text">{children}</span>
    </a>
  );
};

export default MagneticButton;
