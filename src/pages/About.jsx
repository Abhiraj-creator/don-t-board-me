import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import TextReveal from '../components/TextReveal';

const About = () => {
  const imagesRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imagesRef.current.children, {
        scale: 0.8,
        opacity: 0,
        rotation: () => -5 + Math.random() * 10,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.2,
        delay: 0.6,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="page-wrapper about-page">
      <div className="page-header">
        <TextReveal as="h1" className="page-title">ABOUT US</TextReveal>
      </div>

      <div className="about-content">
        <div className="about-text">
          <p className="about-lead">
            FOUNDED IN 2020, WE BELIEVE EVERY PET DESERVES TO BE TREATED LIKE ROYALTY IN THE COMFORT OF THEIR OWN HOME.
          </p>
          <br/>
          <p>
            When we started Don't Board Me, we had one simple mission: to provide the level of care we demanded for our own pets. Boarding facilities can be stressful, loud, and impersonal. We wanted to change the paradigm.
          </p>
          <br/>
          <p>
            Our team consists of bonded, insured, and thoroughly background-checked pet lovers who undergo strict training in animal behavior and first aid. We don't just walk your dog; we become their trusted friend and your peace of mind.
          </p>

          <div className="about-stats">
            <div className="stat">
              <span className="stat-num">500+</span>
              <span className="stat-label">Happy Pets</span>
            </div>
            <div className="stat">
              <span className="stat-num">10k</span>
              <span className="stat-label">Walks Completed</span>
            </div>
            <div className="stat">
              <span className="stat-num">15</span>
              <span className="stat-label">Cities Served</span>
            </div>
          </div>
        </div>

        <div ref={imagesRef} className="about-images">
          <img src="https://picsum.photos/seed/dogs1/800/800" alt="Dogs playing" className="about-img about-img--1" />
          <img src="https://picsum.photos/seed/dogs2/800/800" alt="Dog walker" className="about-img about-img--2" />
        </div>
      </div>
    </div>
  );
};

export default About;
