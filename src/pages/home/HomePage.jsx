import React from 'react';
import HeroSection from './HeroSection';
import FeaturedProperties from './FeaturedProperties';
import Advertise from './Advertise';
import PopularCities from './PopularCities';
import WhyChooseUs from './WhyChooseUs';
import SellProperty from './SellProperty';
import FaqAndBlog from './FaqAndBlog';
import PropertyExchangeOptions from './PropertyExchangeOptions';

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
