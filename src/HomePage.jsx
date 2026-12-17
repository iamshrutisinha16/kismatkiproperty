import React from 'react';
import HeroSection from './sections/HeroSection';
import FeaturedProperties from './sections/FeaturedProperties';
import Advertise from './sections/Advertise';
import PopularCities from './sections/PopularCities';
import WhyChooseUs from './sections/WhyChooseUs';
import SellProperty from './sections/SellProperty';
import FaqAndBlog from './sections/FaqAndBlog';
import PropertyExchangeOptions from './sections/PropertyExchangeOptions';

function HomePage() {
  return (
    <div className="home-page">
      <HeroSection />
      <FeaturedProperties />
      <Advertise />
      <PopularCities />
      <WhyChooseUs />
      <SellProperty />
      <FaqAndBlog />
      <PropertyExchangeOptions />
    </div>
  );
}

export default HomePage;
