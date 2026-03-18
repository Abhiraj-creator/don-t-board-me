import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WalkingDog from './svg/WalkingDog';

gsap.registerPlugin(ScrollTrigger);

const DogWalking = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const howRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
          toggleActions: 'play none none reverse',
        },
      });

      gsap.from(howRef.current, {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: howRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="dog-walking" id="dog-walking">
      <div className="dog-walking__layout">
        <div ref={titleRef} className="dog-walking__title-area">
          <div className="dog-walking__divider" />
          <h2 className="dog-walking__title">DOG<br />WALKING</h2>
        </div>

        <div className="dog-walking__visual">
          <div className="dog-walking__circle">
            <WalkingDog />
          </div>
          <a href="#book" className="dog-walking__cta interactive">BOOK NOW •</a>
        </div>

        {/* Pagination dots */}
        <div className="dog-walking__dots dog-walking__dots--left">
          <span className="dog-walking__dot">2</span>
        </div>
        <div className="dog-walking__dots dog-walking__dots--right">
          <span className="dog-walking__dot">4</span>
        </div>
      </div>

      <div className="dog-walking__how-section">
        <h3 ref={howRef} className="dog-walking__how-title">
          HOW IT WORKS?
          <span className="dog-walking__how-badge">3</span>
        </h3>
      </div>
    </section>
  );
};

export default DogWalking;
