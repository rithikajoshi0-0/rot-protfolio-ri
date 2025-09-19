import React from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import Globe from '@/components/ui/globe';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Content */}
        <div className="text-center lg:text-left space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-blue-400" />
              <span className="text-blue-300 font-medium">Welcome to the Digital Cosmos</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Rithika Joshi B
              </span>
            </h1>
            <div className="text-xl lg:text-2xl text-gray-300 font-light">
              <span className="text-cyan-400">AI Engineer</span> × <span className="text-purple-400">Data Scientist</span> × <span className="text-pink-400">Full Stack Developer</span>
            </div>
          </div>

          <p className="text-lg text-gray-400 max-w-2xl leading-relaxed">
            Navigating the intersection of artificial intelligence, data science, and full-stack development to create innovative solutions that push technological boundaries.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 shadow-lg shadow-blue-500/25"
            >
              Explore Ventures
            </a>
            <a
              href="#contact"
              className="border border-cyan-400 text-cyan-400 px-8 py-3 rounded-full font-semibold hover:bg-cyan-400 hover:text-gray-900 transition-all duration-300 hover:scale-105"
            >
              Connect
            </a>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-4 pt-8">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-blue-500"></div>
            <span className="text-sm text-gray-500">Scroll to discover more</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-purple-500"></div>
          </div>
        </div>

        {/* Right side - Globe */}
        <div className="flex items-center justify-center lg:justify-end">
          <div className="relative">
            <Globe />
            {/* Orbital ring effect */}
            <div className="absolute inset-0 rounded-full border border-blue-500/20 animate-spin" style={{ animation: 'spin 20s linear infinite' }}>
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-400 rounded-full shadow-lg shadow-blue-400/50"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-gray-400" />
      </div>
    </section>
  );
};

export default HeroSection;