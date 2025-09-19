import React from 'react';
import { Code, Database, Brain, Globe2, Server, Cpu } from 'lucide-react';

const SkillConstellations: React.FC = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: ["Python", "C/C++", "JavaScript", "TypeScript"],
      color: "blue"
    },
    {
      title: "AI & Machine Learning",
      icon: Brain,
      skills: ["Deep Learning", "Neural Networks", "Data Analysis", "AI Algorithms"],
      color: "purple"
    },
    {
      title: "Data & Databases",
      icon: Database,
      skills: ["Data Structures", "SQL", "NoSQL", "Data Mining"],
      color: "pink"
    },
    {
      title: "Web Technologies",
      icon: Globe2,
      skills: ["React", "Node.js", "Full Stack", "APIs"],
      color: "cyan"
    },
    {
      title: "Systems & Tools",
      icon: Server,
      skills: ["Git", "Linux", "Docker", "Cloud Platforms"],
      color: "emerald"
    },
    {
      title: "Specialized Skills",
      icon: Cpu,
      skills: ["Algorithm Optimization", "Performance Tuning", "System Design", "Research"],
      color: "amber"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: any } = {
      blue: { bg: "bg-blue-400/5", border: "border-blue-400/10", text: "text-blue-200/90", icon: "text-blue-300/80" },
      purple: { bg: "bg-purple-400/5", border: "border-purple-400/10", text: "text-purple-200/90", icon: "text-purple-300/80" },
      pink: { bg: "bg-pink-400/5", border: "border-pink-400/10", text: "text-pink-200/90", icon: "text-pink-300/80" },
      cyan: { bg: "bg-cyan-400/5", border: "border-cyan-400/10", text: "text-cyan-200/90", icon: "text-cyan-300/80" },
      emerald: { bg: "bg-emerald-400/5", border: "border-emerald-400/10", text: "text-emerald-200/90", icon: "text-emerald-300/80" },
      amber: { bg: "bg-amber-400/5", border: "border-amber-400/10", text: "text-amber-200/90", icon: "text-amber-300/80" }
    };
    return colorMap[color];
  };

  return (
    <section className="relative py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent mb-4">
            Skill Constellations
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400/60 to-purple-400/60 mx-auto mb-6"></div>
          <p className="text-gray-400/90 max-w-2xl mx-auto">
            Expertise spanning across the technological universe, from foundational programming to cutting-edge AI
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const colors = getColorClasses(category.color);
            const IconComponent = category.icon;
            
            return (
              <div 
                key={index}
                className={`${colors.bg} ${colors.border} border rounded-2xl p-6 backdrop-blur-lg hover:scale-105 transition-all duration-300 group`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <IconComponent className={`w-6 h-6 ${colors.icon}`} />
                  <h3 className={`text-lg font-semibold ${colors.text}`}>
                    {category.title}
                  </h3>
                </div>
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <div 
                      key={skillIndex}
                      className="bg-gray-900/40 rounded-lg px-3 py-2 text-gray-300/90 text-sm hover:bg-gray-800/40 transition-colors duration-200"
                    >
                      {skill}
                    </div>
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

export default SkillConstellations;