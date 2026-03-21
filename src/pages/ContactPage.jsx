import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import TextReveal from '../components/TextReveal';
import MagneticButton from '../components/MagneticButton';

const ContactPage = () => {
  const formRef = useRef(null);
  const mapRef = useRef(null);
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Inputs stagger
      gsap.from(formRef.current.children, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        delay: 0.5,
      });

      // Map parallax
      gsap.from(mapRef.current, {
        scale: 0.9,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.8,
      });
    });
    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormState({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="page-wrapper contact-page">
      <div className="page-header">
        <TextReveal as="h1" className="page-title">GET IN TOUCH</TextReveal>
      </div>

      <div className="contact-container">
        <div className="contact-grid">
          <div className="contact-info">
            <p className="contact-p">WE WOULD LOVE TO HEAR FROM YOU! FILL OUT THE FORM AND OUR TEAM WILL BE IN TOUCH SHORTLY TO DISCUSS YOUR PET'S NEEDS.</p>
            
            <div className="contact-details">
              <div className="contact-detail">
                <strong>Email:</strong> hello@dontboardme.com
              </div>
              <div className="contact-detail">
                <strong>Phone:</strong> 858-449-2691
              </div>
              <div className="contact-detail">
                <strong>Address:</strong> 123 Bark Avenue, Dogtown, CA 92101
              </div>
            </div>
          </div>

          <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <input 
                type="text" 
                name="name" 
                placeholder="YOUR NAME *" 
                value={formState.name}
                onChange={handleChange}
                required 
                className="interactive" 
              />
            </div>
            <div className="input-group">
              <input 
                type="email" 
                name="email" 
                placeholder="EMAIL ADDRESS *" 
                value={formState.email}
                onChange={handleChange}
                required 
                className="interactive" 
              />
            </div>
            <div className="input-group">
              <input 
                type="tel" 
                name="phone" 
                placeholder="PHONE NUMBER" 
                value={formState.phone}
                onChange={handleChange}
                className="interactive" 
              />
            </div>
            <div className="input-group">
              <textarea 
                name="message" 
                placeholder="TELL US ABOUT YOUR PET(S) *" 
                rows="4"
                value={formState.message}
                onChange={handleChange}
                required 
                className="interactive"
              ></textarea>
            </div>
            <button type="submit" className="contact-submit-btn interactive">
              SEND MESSAGE
            </button>
          </form>
        </div>

        <div ref={mapRef} className="contact-map">
          {/* Placeholder map visually matches the editorial style */}
          <div className="map-placeholder">
            <svg width="100%" height="100%" viewBox="0 0 1000 400" preserveAspectRatio="none">
              <rect x="0" y="0" width="1000" height="400" fill="var(--cream)" />
              {/* Minimalist street map grids */}
              <path d="M0 100 L1000 100 M0 200 L1000 200 M0 300 L1000 300 M200 0 L200 400 M400 0 L400 400 M600 0 L600 400 M800 0 L800 400" stroke="var(--border-color)" strokeWidth="2" />
              <path d="M100 0 L900 400 M0 150 L1000 350 M300 0 L700 400" stroke="var(--border-color)" strokeWidth="4" />
              {/* Location marker */}
              <circle cx="500" cy="200" r="15" fill="var(--red)" />
              <circle cx="500" cy="200" r="30" fill="var(--red)" opacity="0.3" className="pulse-map" />
            </svg>
            <style>{`
              .pulse-map {
                animation: mapPulse 2s infinite;
                transform-origin: center;
              }
              @keyframes mapPulse {
                0% { transform: scale(0.5); opacity: 0.8; }
                100% { transform: scale(2.5); opacity: 0; }
              }
            `}</style>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ContactPage;
