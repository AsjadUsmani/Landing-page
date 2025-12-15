import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection';
import FeatureSection from './components/FeatureSection';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

const App = () => {
  const headerVariants = {
    hidden: { y: -50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };
  const heroButtonVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.05, transition: { duration: 0.2 } },
    tap: { scale: 0.95 },
  };
  const featureVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: i => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.15,
        type: "spring",
        stiffness: 100,
      },
    }),
  };
  return (
    <div className="min-h-screen bg-gray-900 font-sans text-white">
      <Navbar headerVariants={headerVariants} heroButtonVariants={heroButtonVariants} />
      <main>
        <HeroSection heroButtonVariants={heroButtonVariants} />
        <FeatureSection featureVariants={ featureVariants } />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}

export default App
