import { useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TextReveal = ({ children, className = '', as: Tag = 'h2', delay = 0 }) => {
  const containerRef = useRef(null);
  
  // Memoize words to prevent unnecessary re-renders
  const words = useMemo(() => {
    if (typeof children !== 'string') return [];
    return children.split(' ');
  }, [children]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || words.length === 0) return;

    const wordEls = el.querySelectorAll('.text-reveal-word');

    const ctx = gsap.context(() => {
      gsap.to(wordEls, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power4.out',
        stagger: 0.06,
        delay,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    }, el);

    return () => ctx.revert();
  }, [words, delay]);

  if (typeof children !== 'string') return <Tag className={className}>{children}</Tag>;

  return (
    <Tag ref={containerRef} className={className} style={{ perspective: '400px' }}>
      {words.map((word, i) => (
        <span 
          key={i} 
          style={{ 
            overflow: 'hidden', 
            display: 'inline-block', 
            verticalAlign: 'top',
            marginRight: i < words.length - 1 ? '0.25em' : '0' 
          }}
        >
          <span 
            className="text-reveal-word" 
            style={{ 
              display: 'inline-block', 
              transform: 'translateY(115%)',
              opacity: 0
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
};

export default TextReveal;
