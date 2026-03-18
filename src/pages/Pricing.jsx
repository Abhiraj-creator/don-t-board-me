import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import TextReveal from '../components/TextReveal';

const plans = [
  {
    name: 'BASIC',
    price: '$25',
    period: 'per walk',
    features: ['30 Min Walk', 'Feeding & Water', 'Photo Updates', 'Paws Wiped'],
    color: 'var(--cream)',
    recommended: false,
  },
  {
    name: 'PREMIUM',
    price: '$45',
    period: 'per sitting',
    features: ['60 Min Visit', 'Feeding & Water', 'Photo/Video Updates', 'Playtime', 'Mail Collection'],
    color: 'var(--red)',
    textColor: 'var(--white)',
    recommended: true,
  },
  {
    name: 'OVERNIGHT',
    price: '$85',
    period: 'per night',
    features: ['12 Hour Stay', 'Evening/Morning Walks', 'Feeding routines', 'House Sitting', 'Constant Updates'],
    color: 'var(--cream)',
    recommended: false,
  },
];

const Pricing = () => {
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current.children, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        delay: 0.2,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="page-wrapper pricing-page">
      <div className="page-header">
        <TextReveal as="h1" className="page-title">OUR PRICING</TextReveal>
        <p className="page-subtitle">TRANSPARENT RATES FOR PREMIUM CARE</p>
      </div>

      <div ref={cardsRef} className="pricing-grid">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`pricing-card-clean ${plan.recommended ? 'pricing-card-clean--recommended' : ''}`}
            style={{ backgroundColor: plan.color, color: plan.textColor || 'var(--text-main)' }}
          >
            {plan.recommended && <div className="pricing-badge-new">MOST POPULAR</div>}
            
            <h3 className="pricing-name-new">{plan.name}</h3>
            
            <div className="pricing-cost-new">
              <span className="pricing-amt-new">{plan.price}</span>
              <span className="pricing-per-new">{plan.period}</span>
            </div>

            <ul className="pricing-list-new">
              {plan.features.map((feature, j) => (
                <li key={j}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '12px'}}>
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <button className="pricing-btn-new interactive" style={{
              background: plan.recommended ? 'var(--white)' : 'var(--text-main)',
              color: plan.recommended ? 'var(--red)' : 'var(--white)'
            }}>
              SELECT PLAN
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
