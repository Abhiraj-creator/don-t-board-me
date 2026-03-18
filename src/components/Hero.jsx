import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroDog from './svg/HeroDog';
import HeroParticles from './HeroParticles';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef(null);
  const leftTextRef = useRef(null);
  const rightTextRef = useRef(null);
  const dogRef = useRef(null);
  const parallaxRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero text entrance
      gsap.from(leftTextRef.current.children, {
        x: -150,
        opacity: 0,
        duration: 1.4,
        ease: 'power4.out',
        stagger: 0.15,
        delay: 0.3,
      });

      gsap.from(rightTextRef.current.children, {
        x: 150,
        opacity: 0,
        duration: 1.4,
        ease: 'power4.out',
        stagger: 0.15,
        delay: 0.45,
      });

      // Dog entrance with scale & rotation
      gsap.from(dogRef.current, {
        scale: 0.8,
        opacity: 0,
        rotation: -3,
        duration: 1.6,
        ease: 'power3.out',
        delay: 0.2,
      });

      // Parallax on scroll
      gsap.to(parallaxRef.current, {
        y: 100,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="hero" id="hero">
      {/* 3D Particle overlay */}
      <HeroParticles />

      <div className="hero__content" ref={parallaxRef}>
        <div ref={leftTextRef} className="hero__left-text">
          <h1 className="hero__headline">A TIRED</h1>
          <h1 className="hero__headline">DOG IS</h1>
        </div>

        <div
          ref={dogRef}
          className="hero__dog"
          style={{
            transform: `translate(calc(-50% + ${mousePos.x * 15}px), calc(-45% + ${mousePos.y * 10}px)) rotateY(${mousePos.x * 5}deg) rotateX(${mousePos.y * -3}deg)`,
            transition: 'transform 0.3s ease-out',
          }}
        >
          <HeroDog />
        </div>

        <div ref={rightTextRef} className="hero__right-text">
          <h1 className="hero__headline hero__headline--right">A</h1>
          <h1 className="hero__headline hero__headline--right">HAPPY</h1>
          <h1 className="hero__headline hero__headline--right">DOG!</h1>
          <p className="hero__subtitle">YOUR TRUSTED IN-HOME PET CARE COMPANIONS!</p>
        </div>
      </div>

      {/* Social icons */}
      <div className="hero__socials">
        <a href="#" className="hero__social interactive" aria-label="Instagram">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E8231A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="17.5" cy="6.5" r="1.5" fill="#E8231A" />
          </svg>
        </a>
        <a href="#" className="hero__social interactive" aria-label="YouTube">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E8231A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
            <polygon points="9.75,15.02 15.5,12 9.75,8.98" fill="#E8231A" />
          </svg>
        </a>
        <a href="#" className="hero__social interactive" aria-label="TikTok">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E8231A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 12a4 4 0 104 4V4a5 5 0 005 5" />
          </svg>
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll-indicator">
        <span>SCROLL</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
};

export default Hero;
