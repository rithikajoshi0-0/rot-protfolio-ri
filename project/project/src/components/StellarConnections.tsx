import React from 'react';
import { Mail, Linkedin, Github, Instagram, ExternalLink } from 'lucide-react';

const StellarConnections: React.FC = () => {
  const connections = [
    {
      name: "Email",
      icon: Mail,
      value: "rithikajoshi.b@gmail.com",
      link: "mailto:rithikajoshi.b@gmail.com",
      color: "from-red-500 to-pink-500"
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      value: "rithikajoshi1130",
      link: "https://www.linkedin.com/in/rithikajoshi1130",
      color: "from-blue-500 to-blue-600"
    },
    {
      name: "GitHub",
      icon: Github,
      value: "rithikajoshi0-0",
      link: "https://github.com/rithikajoshi0-0",
      color: "from-gray-600 to-gray-700"
    },
    {
      name: "Instagram",
      icon: Instagram,
      value: "rithikajoshi.b",
      link: "https://www.instagram.com/rithikajoshi.b/?hl=en",
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <section className="relative py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent mb-4">
            Stellar Connections
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400/60 to-purple-400/60 mx-auto mb-6"></div>
          <p className="text-gray-400/90 max-w-2xl mx-auto">
            Connect across the digital universe - let's collaborate and create something extraordinary
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {connections.map((connection, index) => {
            const IconComponent = connection.icon;
            
            return (
              <a
                key={index}
                href={connection.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/20 hover:border-gray-600/30 transition-all duration-300 hover:scale-105 block"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${connection.color}`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-blue-200 transition-colors">
                      {connection.name}
                    </h3>
                    <p className="text-gray-400/90 text-sm">
                      {connection.value}
                    </p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-500/80 group-hover:text-blue-300 transition-colors" />
                </div>
              </a>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <div className="bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-lg rounded-2xl p-8 border border-gray-700/20">
            <h3 className="text-xl font-semibold text-white mb-4">Ready to Collaborate?</h3>
            <p className="text-gray-300/90 mb-6">
              Whether you have a project idea, need technical expertise, or just want to connect with a fellow tech enthusiast, I'm always excited to explore new opportunities in the vast digital cosmos.
            </p>
            <a
              href="mailto:rithikajoshi.b@gmail.com"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-700 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-purple-800 transition-all duration-300 hover:scale-105"
            >
              <Mail className="w-5 h-5" />
              Launch a Message
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StellarConnections;