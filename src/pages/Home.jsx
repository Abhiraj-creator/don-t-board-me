import { useEffect } from 'react';
import Hero from '../components/Hero';
import AboutTagline from '../components/AboutTagline';
import OurServices from '../components/OurServices';
import DogWalking from '../components/DogWalking';
import ProcessCards from '../components/ProcessCards';
import CTAStatement from '../components/CTAStatement';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Hero />
      <AboutTagline />
      <OurServices />
      <DogWalking />
      <ProcessCards />
      <CTAStatement />
      <Testimonials />
      <Contact />
    </>
  );
};

export default Home;
