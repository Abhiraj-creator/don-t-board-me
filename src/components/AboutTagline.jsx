import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutTagline = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'top 30%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="about-tagline" id="about-us">
      <p ref={textRef} className="about-tagline__text">
        HERE AT DON'T BOARD ME PET SITTING, WE UNDERSTAND THAT YOUR PETS ARE JUST AS
        MUCH A MEMBER OF YOUR FAMILY AS, WELL, YOU ARE!
      </p>
    </section>
  );
};

export default AboutTagline;
