import React from 'react';
import AboutSection from '../components/AboutSection';
import WhyChooseSection from '../components/WhyChooseSection';

export default function AboutPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <AboutSection />
      <WhyChooseSection />
    </div>
  );
}
