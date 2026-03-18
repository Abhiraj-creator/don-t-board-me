import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import CustomCursor from './CustomCursor';

const pageTransition = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

const Layout = () => {
  const location = useLocation();

  return (
    <div className="app">
      <CustomCursor />
      <Navbar />
      <AnimatePresence 
        mode="wait"
        onExitComplete={() => {
          // Scroll to top perfectly between page transitions
          window.scrollTo(0, 0);
          // Wait a tick for the new page DOM to mount, then refresh ScrollTriggers
          setTimeout(() => {
            ScrollTrigger.refresh();
          }, 100);
        }}
      >
        <motion.div
          key={location.pathname}
          variants={pageTransition}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ width: '100%' }}
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>

      <footer className="footer">
        <div className="footer__content">
          <p className="footer__copyright">© 2026 DON'T BOARD ME. ALL RIGHTS RESERVED</p>
          <div className="footer__links">
            <a href="#" className="interactive">PRIVACY POLICY</a>
            <a href="#" className="interactive">TERMS OF USE</a>
            <a href="#" className="interactive">FAQ</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
