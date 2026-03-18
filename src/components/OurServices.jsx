import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GrayDog from './svg/GrayDog';

gsap.registerPlugin(ScrollTrigger);

const OurServices = () => {
  const sectionRef = useRef(null);
  const dogRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Gently bounce the dog
      gsap.to(dogRef.current, {
        y: -15,
        duration: 2,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1,
      });

      // Simple fade up for the section
      gsap.from(sectionRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="our-services" id="services">
      <span className="our-services__label">WHAT WE DO</span>
      <h2 className="our-services__heading">OUR SERVICES</h2>

      <div className="our-services__dog-container" ref={dogRef}>
        <div className="our-services__dog-circle" />
        <GrayDog />
      </div>
    </section>
  );
};

export default OurServices;
