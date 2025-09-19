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
              <Sparkles className="w-6 h-6 text-blue-300/80" />
              <span className="text-blue-200/80 font-medium">Welcome to the Digital Cosmos</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                Rithika Joshi B
              </span>
            </h1>
            <div className="text-xl lg:text-2xl text-gray-300 font-light">
              <span className="text-blue-300">AI Engineer</span> × <span className="text-purple-300">Data Scientist</span> × <span className="text-pink-300">Full Stack Developer</span>
            </div>
          </div>

          <p className="text-lg text-gray-400/90 max-w-2xl leading-relaxed">
            Navigating the intersection of artificial intelligence, data science, and full-stack development to create innovative solutions that push technological boundaries.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="bg-gradient-to-r from-blue-600 to-purple-700 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-purple-800 transition-all duration-300 hover:scale-105 shadow-lg shadow-blue-600/20"
            >
              Explore Ventures
            </a>
            <a
              href="#contact"
              className="border border-blue-300/60 text-blue-300 px-8 py-3 rounded-full font-semibold hover:bg-blue-300/10 hover:border-blue-300 transition-all duration-300 hover:scale-105"
            >
              Connect
            </a>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-4 pt-8">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-blue-400/50"></div>
            <span className="text-sm text-gray-500/80">Scroll to discover more</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-purple-400/50"></div>
          </div>
        </div>

        {/* Right side - Globe */}
        <div className="flex items-center justify-center lg:justify-end">
          <div className="relative">
            <Globe />
            {/* Orbital ring effect */}
            <div className="absolute inset-0 rounded-full border border-blue-400/10 animate-spin" style={{ animation: 'spin 25s linear infinite' }}>
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-blue-300/60 rounded-full shadow-lg shadow-blue-300/30"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-gray-500/60" />
      </div>
    </section>
  );
};

export default HeroSection;