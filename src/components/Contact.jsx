import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TennisBall from './svg/TennisBall';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current.children, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 55%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Ball positions for scattered layout
  const balls = [
    { size: 65, top: '5%', left: '8%', duration: '5s', delay: '0s' },
    { size: 48, top: '12%', right: '5%', duration: '7s', delay: '1s' },
    { size: 90, top: '30%', left: '-3%', duration: '6s', delay: '0.5s' },
    { size: 55, top: '55%', right: '12%', duration: '8s', delay: '2s' },
    { size: 75, bottom: '15%', left: '15%', duration: '5.5s', delay: '1.5s' },
    { size: 40, top: '20%', left: '40%', duration: '6.5s', delay: '0.8s' },
    { size: 60, bottom: '10%', right: '25%', duration: '7.5s', delay: '0.3s' },
    { size: 50, top: '8%', left: '60%', duration: '5s', delay: '2.2s' },
    { size: 85, bottom: '25%', right: '-2%', duration: '6s', delay: '1.2s' },
    { size: 45, top: '45%', left: '75%', duration: '8s', delay: '0.7s' },
  ];

  return (
    <section ref={sectionRef} className="contact" id="contacts">
      <div className="contact__arrow">↓</div>

      {/* Floating yellow tennis balls */}
      {balls.map((ball, i) => (
        <div
          key={i}
          className="contact__ball float-ball"
          style={{
            position: 'absolute',
            top: ball.top,
            bottom: ball.bottom,
            left: ball.left,
            right: ball.right,
            animationDuration: ball.duration,
            animationDelay: ball.delay,
          }}
        >
          <TennisBall size={ball.size} />
        </div>
      ))}

      <div ref={headingRef} className="contact__content">
        <h2 className="contact__heading">HAVE</h2>
        <h2 className="contact__heading">QUESTIONS?</h2>
        <p className="contact__subtext">CONTACT US AT 858-449-2691.</p>
        <a href="#book" className="contact__cta interactive" id="book">BOOK NOW •</a>
      </div>
    </section>
  );
};

export default Contact;
