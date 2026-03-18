import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TextReveal = ({ children, className = '', as: Tag = 'h2', delay = 0 }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const text = el.textContent;
    const words = text.split(' ');
    el.innerHTML = '';

    words.forEach((word, i) => {
      const wrapper = document.createElement('span');
      wrapper.style.overflow = 'hidden';
      wrapper.style.display = 'inline-block';
      wrapper.style.verticalAlign = 'top';

      const inner = document.createElement('span');
      inner.textContent = word;
      inner.style.display = 'inline-block';
      inner.style.transform = 'translateY(115%)';
      inner.className = 'text-reveal-word';

      wrapper.appendChild(inner);
      el.appendChild(wrapper);

      // Add space between words
      if (i < words.length - 1) {
        const space = document.createElement('span');
        space.innerHTML = '&nbsp;';
        space.style.display = 'inline-block';
        el.appendChild(space);
      }
    });

    const wordEls = el.querySelectorAll('.text-reveal-word');

    const ctx = gsap.context(() => {
      gsap.to(wordEls, {
        y: 0,
        duration: 0.8,
        ease: 'power4.out',
        stagger: 0.06,
        delay,
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    return () => ctx.revert();
  }, [delay]);

  return (
    <Tag ref={containerRef} className={className}>
      {children}
    </Tag>
  );
};

export default TextReveal;
