import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FormWoman from './svg/FormWoman';
import VideoCallPhones from './svg/VideoCallPhones';
import HuggingWoman from './svg/HuggingWoman';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    num: '01.',
    badge: '1',
    badgeBg: '#F5D800',
    title: 'FILL OUT\nTHE FORM',
    desc: 'FILL OUT INFORMATION, UPLOAD YOUR PHOTO AND BECOME A BASIC MEMBER.',
    Illustration: FormWoman,
  },
  {
    num: '02.',
    badge: '2',
    badgeBg: '#F5D800',
    title: 'YOU ARE BEING\nCONTACTED',
    desc: 'BASED ON YOUR PROFILE WE\'LL SHOW YOU THE MEMBERS THAT ARE NEAR YOU.',
    Illustration: VideoCallPhones,
  },
  {
    num: '03.',
    badge: '3',
    badgeBg: '#E8231A',
    title: 'FIRST\nMEETING',
    desc: 'BEFORE YOU CAN MESSAGE AND ARRANGE A \'WELCOME WOOF\' YOU\'LL NEED TO BECOME A PREMIUM MEMBER',
    Illustration: HuggingWoman,
  },
];

const ProcessCards = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    let mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        // Pin the section and scrub timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=3000', // Scroll length to reveal
            pin: true,
            scrub: 1,
          },
        });

        // Instantly force all cards offscreen to the left
        gsap.set(cardsRef.current, { xPercent: -200, opacity: 0 });

        // 1. Reveal first card seamlessly
        tl.to(cardsRef.current[0], { xPercent: 0, opacity: 1, ease: 'power2.out', duration: 1 })
          .to({}, { duration: 0.1 }) // small scroll pause

        // 2. Reveal second card dynamically
          .to(cardsRef.current[1], { xPercent: 0, opacity: 1, ease: 'power2.out', duration: 1 })
          .to({}, { duration: 0.1 }) // small scroll pause

        // 3. Reveal third card smoothly
          .to(cardsRef.current[2], { xPercent: 0, opacity: 1, ease: 'power2.out', duration: 1 })
          .to({}, { duration: 0.5 }); // Let them stay visible for a moment before unlocking
          
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="process-pin-wrapper">
      <section ref={sectionRef} className="process-pin" id="process">
        <span className="process-pin__label">HOW IT WORKS</span>
        <div className="process-pin__container">
          {cards.map((card, i) => (
            <div 
              key={i} 
              className="process-card-row"
              ref={(el) => (cardsRef.current[i] = el)}
            >
              <div className="process-card-row__tab">PROCESS</div>
              
              <div className="process-card-row__content">
                <h3 className="process-card-row__title">{card.title}</h3>
                <div className="process-card-row__num">{card.num}</div>
                <p className="process-card-row__desc">{card.desc}</p>
              </div>
              
              <div className="process-card-row__bottom">
                <div 
                  className="process-card-row__badge" 
                  style={{ backgroundColor: card.badgeBg }}
                >
                  {card.badge}
                </div>
                <card.Illustration />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProcessCards;
