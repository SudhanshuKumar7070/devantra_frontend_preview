import React from 'react';
import Hero from '../components/Hero';
import Capabilities from '../components/Capabilities';
import Gallery from '../components/Gallery';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <Capabilities />
      <Gallery />
      <CTA />
    </>
  );
};

export default Home;
