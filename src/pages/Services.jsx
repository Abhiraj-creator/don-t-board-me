import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TextReveal from '../components/TextReveal';

gsap.registerPlugin(ScrollTrigger);

const servicesList = [
  {
    title: 'PRIVATE WALKS',
    description: 'ONE-ON-ONE ATTENTION FOR YOUR DOG, ENSURING THEY GET THE EXERCISE AND STIMULATION THEY NEED TAILORED TO THEIR PACE.',
    image: 'https://picsum.photos/seed/srv1/800/800',
    number: '01',
  },
  {
    title: 'PUPPY VISITS',
    description: 'SHORT DROP-INS PERFECT FOR YOUNG PUPS WHO NEED POTTIE BREAKS, LUNCH, AND A LITTLE PLAYTIME WHILE YOU ARE AT WORK.',
    image: 'https://picsum.photos/seed/srv2/800/800',
    number: '02',
  },
  {
    title: 'OVERNIGHT SITTING',
    description: 'WE STAY IN YOUR HOME SO YOUR PETS CAN MAINTAIN THEIR ROUTINE IN THEIR OWN ENVIRONMENT, REDUCING STRESS FOR EVERYONE.',
    image: 'https://picsum.photos/seed/srv3/800/800',
    number: '03',
  },
  {
    title: 'PET TAXI',
    description: 'SAFE TRANSPORTATION TO VET APPOINTMENTS, GROOMERS, OR DAYCARE WHEN YOU CANNOT TAKE THEM YOURSELF.',
    image: 'https://picsum.photos/seed/srv4/800/800',
    number: '04',
  },
];

const Services = () => {
  const listRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = listRef.current.children;

      Array.from(items).forEach((item, index) => {
        gsap.from(item, {
          y: 70,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="page-wrapper services-page">
      <div className="page-header">
        <TextReveal as="h1" className="page-title">ALL SERVICES</TextReveal>
      </div>

      <div ref={listRef} className="services-list">
        {servicesList.map((service, i) => (
          <div key={i} className="service-item interactive">
            <div className="service-item__content">
              <span className="service-item__number">{service.number}</span>
              <h2 className="service-item__title">{service.title}</h2>
              <p className="service-item__description">{service.description}</p>
            </div>
            
            <div className="service-item__image-wrap">
              <img src={service.image} alt={service.title} className="service-item__img" />
            </div>
            
            <div className="service-item__arrow">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
