import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Products from '../components/Products';
import DigitalSolutions from '../components/DigitalSolutions';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Products />
      <DigitalSolutions />
      <Testimonials />
      <Contact />
    </>
  );
};

export default Home;
