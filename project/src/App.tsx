import React from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import CosmicIdentity from './components/CosmicIdentity';
import SkillConstellations from './components/SkillConstellations';
import GalacticVentures from './components/GalacticVentures';
import StellarConnections from './components/StellarConnections';
import StarField from './components/StarField';
import './App.css';

function App() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20 text-white overflow-x-hidden">
      <StarField />
      <div className="relative z-10">
        <Navigation />
        <main>
          <HeroSection />
          <div id="identity">
            <CosmicIdentity />
          </div>
          <div id="skills">
            <SkillConstellations />
          </div>
          <div id="projects">
            <GalacticVentures />
          </div>
          <div id="contact">
            <StellarConnections />
          </div>
        </main>
        
        <footer className="relative py-8 px-6 border-t border-gray-700/50">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-gray-400">
              © 2025 Rithika Joshi B. Crafted with ✨ in the digital cosmos.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;