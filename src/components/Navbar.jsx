import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import DogLogo from './svg/DogLogo';
import ThemeToggle from './ThemeToggle';
import BubbleMenu from './BubbleMenu';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Magnetic effect on logo
  useEffect(() => {
    const logo = navRef.current?.querySelector('.navbar__left');
    if (!logo) return;

    const handleMove = (e) => {
      const rect = logo.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.08;
      const dy = (e.clientY - cy) * 0.08;
      gsap.to(logo, { x: dx, y: dy, duration: 0.4, ease: 'power2.out' });
    };
    const handleLeave = () => {
      gsap.to(logo, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    };

    logo.addEventListener('mousemove', handleMove);
    logo.addEventListener('mouseleave', handleLeave);
    return () => {
      logo.removeEventListener('mousemove', handleMove);
      logo.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  const navLinks = [
    { label: 'PRICING', path: '/pricing' },
    { label: 'ABOUT US', path: '/about' },
    { label: 'SERVICES', path: '/services' },
    { label: 'BLOG', path: '/' },
    { label: 'CONTACTS', path: '/contact' },
  ];

  const bubbleItems = [
    {
      label: 'home',
      href: '/',
      ariaLabel: 'Home',
      rotation: -8,
      hoverStyles: { bgColor: '#3b82f6', textColor: '#ffffff' }
    },
    {
      label: 'about',
      href: '/about',
      ariaLabel: 'About',
      rotation: 8,
      hoverStyles: { bgColor: '#10b981', textColor: '#ffffff' }
    },
    {
      label: 'services',
      href: '/services',
      ariaLabel: 'Services',
      rotation: 8,
      hoverStyles: { bgColor: '#f59e0b', textColor: '#ffffff' }
    },
    {
      label: 'pricing',
      href: '/pricing',
      ariaLabel: 'Pricing',
      rotation: 8,
      hoverStyles: { bgColor: '#ef4444', textColor: '#ffffff' }
    },
    {
      label: 'contact',
      href: '/contact',
      ariaLabel: 'Contact',
      rotation: -8,
      hoverStyles: { bgColor: '#8b5cf6', textColor: '#ffffff' }
    }
  ];

  return (
    <nav ref={navRef} className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <Link to="/" className="navbar__left interactive">
        <DogLogo color="#E8231A" size={55} />
        <span className="navbar__brand">DON'T<br/>BOARD<br/>ME</span>
      </Link>

      {/* Desktop Links */}
      <ul className="navbar__links navbar__links--desktop">
        {navLinks.map((link) => (
          <li key={link.label}>
            <Link
              to={link.path}
              className={`interactive ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="navbar__actions">
        <ThemeToggle />
        <Link to="/contact" className="navbar__cta interactive navbar__cta--desktop">BOOK NOW</Link>
        
        {/* Mobile Nav via BubbleMenu */}
        <div className="navbar__mobile-bubble">
          <BubbleMenu
            logo={null}
            items={bubbleItems}
            menuAriaLabel="Toggle navigation"
            menuBg="var(--teal-dark)"
            menuContentColor="var(--text-main)"
            useFixedPosition={true}
            animationEase="power3.out"
            animationDuration={0.8}
            staggerDelay={0.12}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
