import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CTAStatement = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="cta-statement">
      <div className="cta-statement__content">
        <span className="cta-statement__label">HIRE WITH EXPERIENCE ↓</span>
        <h2 ref={headingRef} className="cta-statement__heading">
          THE CARE YOUR<br />PET DESERVES!
        </h2>
        <a href="/contact" className="cta-statement__btn interactive">GET STARTED TODAY</a>
      </div>
    </section>
  );
};

export default CTAStatement;
