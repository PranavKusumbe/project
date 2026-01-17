import React from 'react';
import HeroSection from './components/HeroSection';
import SocialProof from './components/SocialProof';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import RightApproachSection from './components/RightApproachSection';
import ServicesSection from './components/ServicesSection';
import RevenueSection from './components/RevenueSection';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import PodcastSection from './components/PodcastSection';
import NewsletterSection from './components/NewsletterSection';
import ResourcesSection from './components/ResourcesSection';
import CTASection from './components/CTASection';
import './App.css';

function App() {
  return (
    <div className="App">
      <HeroSection />
      <SocialProof />
      <ProblemSection />
      <SolutionSection />
      <RightApproachSection />
      <ServicesSection />
      <RevenueSection />
      <AboutSection />
      <TestimonialsSection />
      <PodcastSection />
      <NewsletterSection />
      <ResourcesSection />
      <CTASection />
    </div>
  );
}

export default App;
