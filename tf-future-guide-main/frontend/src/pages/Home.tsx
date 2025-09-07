
import React from 'react';
import Hero from '../components/Hero';
import HomePage from '../components/HomePage';
import SpotlightCareers from './spotlightCareers';
import CareerPollSection from './pollSelection';
import SecondaryNavbar from '../components/SecondaryNavBar';


const homePage: React.FC =() => {
  return (
    <>
      <SecondaryNavbar />
      <Hero />
      <HomePage />
      <div className="App">
      <h1 className='text-center'>Welcome to the Tech Poll</h1>
      <CareerPollSection />
    </div>
      <SpotlightCareers/>
     
    </>
  );
};

export default homePage;




