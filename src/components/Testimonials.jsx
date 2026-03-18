import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    author: 'JANE DOE',
    city: 'SAN DIEGO, CA',
    quote: "I RECENTLY USED THE DOG CARE SERVICE, AND I COULDN'T BE HAPPIER! THE TEAM TOOK EXCELLENT CARE OF OUR PUP.",
  },
  {
    author: 'MIKE SMITH',
    city: 'AUSTIN, TX',
    quote: 'ABSOLUTELY WONDERFUL EXPERIENCE! MY DOG WAS SO HAPPY AND RELAXED WHEN I PICKED HIM UP. WOULD RECOMMEND 100%!',
  },
  {
    author: 'CLARA BEAU',
    city: 'SEATTLE, WA',
    quote: "THE WALKERS ARE INCREDIBLY PROFESSIONAL AND MY PUP GETS EXCITED EVERY TIME THEY ARRIVE. BEST SERVICE IN TOWN!",
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const quoteRef = useRef(null);
  const sectionRef = useRef(null);

  const handleSelect = (index) => {
    if (isAnimating || index === active) return;
    setIsAnimating(true);

    gsap.to(quoteRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        setActive(index);
        gsap.fromTo(
          quoteRef.current,
          { opacity: 0, y: -20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'power3.out',
            onComplete: () => setIsAnimating(false),
          }
        );
      },
    });
  };

  const nextTick = () => {
    const nextIndex = active >= testimonials.length - 1 ? 0 : active + 1;
    handleSelect(nextIndex);
  };

  const prevTick = () => {
    const prevIndex = active <= 0 ? testimonials.length - 1 : active - 1;
    handleSelect(prevIndex);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 60,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="testimonials-new" id="testimonials">
      <span className="testimonials-new__label">WHAT THEY SAY</span>
      
      <div className="testimonials-new__container">
        <div ref={quoteRef} className="testimonials-new__body">
          <p className="testimonials-new__quote">"{testimonials[active].quote}"</p>
          <div className="testimonials-new__author">- {testimonials[active].author}, {testimonials[active].city}</div>
        </div>
        
        <div className="testimonials-new__controls">
          <button className="testimonials-new__btn interactive" onClick={prevTick}>← PREV</button>
          <div className="testimonials-new__dots">
            {testimonials.map((_, i) => (
              <div 
                key={i} 
                className={`testimonials-new__dot ${i === active ? 'testimonials-new__dot--active' : ''}`}
                onClick={() => handleSelect(i)}
              />
            ))}
          </div>
          <button className="testimonials-new__btn interactive" onClick={nextTick}>NEXT →</button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
