import React from 'react';
import { Rocket, Zap, GraduationCap, Globe } from 'lucide-react';

const GalacticVentures: React.FC = () => {
  const projects = [
    {
      title: "Dynamic Routing Optimization System",
      description: "Advanced algorithmic solution for optimizing routing paths using AI-driven decision making and real-time data analysis.",
      icon: Zap,
      tags: ["AI", "Algorithms", "Optimization", "Python"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Ryze Platform",
      description: "Innovative platform designed to elevate user experiences through intelligent data processing and seamless integration.",
      icon: Rocket,
      tags: ["Full Stack", "Data Processing", "Platform Development"],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "EVE - Education via Entertainment",
      description: "Revolutionary educational platform that gamifies learning experiences using cutting-edge entertainment technologies.",
      icon: GraduationCap,
      tags: ["EdTech", "Gaming", "UI/UX", "Interactive Learning"],
      color: "from-emerald-500 to-teal-500"
    },
    {
      title: "Cynotech Service Website",
      description: "Currently developing a comprehensive service website with modern web technologies and robust backend architecture.",
      icon: Globe,
      tags: ["Web Development", "Services", "Backend", "In Progress"],
      color: "from-amber-500 to-orange-500"
    }
  ];

  return (
    <section className="relative py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent mb-4">
            Galactic Ventures
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400/60 to-purple-400/60 mx-auto mb-6"></div>
          <p className="text-gray-400/90 max-w-2xl mx-auto">
            Exploring the digital cosmos through innovative projects and technological breakthroughs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            
            return (
              <div 
                key={index}
                className="group bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/20 hover:border-gray-600/30 transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${project.color}`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-200 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400/90 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="px-3 py-1 text-xs rounded-full bg-gray-900/40 text-gray-300/90 border border-gray-700/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GalacticVentures;