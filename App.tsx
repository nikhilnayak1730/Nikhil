
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import GrowthChart from './components/GrowthChart';
import Achievements from './components/Achievements';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-200 min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <GrowthChart />
        <Achievements />
      </main>
      <Footer />
    </div>
  );
};

export default App;
