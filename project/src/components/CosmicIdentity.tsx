import React from 'react';
import { Sparkles, Code2, Database } from 'lucide-react';

const CosmicIdentity: React.FC = () => {
  return (
    <section className="relative py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="text-blue-400 w-6 h-6" />
            <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Cosmic Identity
            </h2>
            <Sparkles className="text-purple-400 w-6 h-6" />
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8"></div>
        </div>

        <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 backdrop-blur-lg rounded-2xl p-8 border border-blue-500/20 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1">
              <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                <div className="text-4xl font-bold bg-gradient-to-br from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  RJ
                </div>
              </div>
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2">Rithika Joshi B</h3>
            <div className="flex items-center justify-center gap-2 mb-4">
              <Database className="text-blue-400 w-5 h-5" />
              <p className="text-blue-300 font-semibold">Artificial Intelligence & Data Science</p>
              <Code2 className="text-purple-400 w-5 h-5" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-400" />
                Bio Constellation
              </h4>
              <p className="text-gray-300 leading-relaxed">
                Rithika Joshi B is a passionate AI and Data Science developer who thrives at the intersection of advanced programming and innovation. With expertise in Python and C extensions, data structures, and full stack development, she creates powerful solutions that push the boundaries of technology.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-purple-400" />
                Core Expertise
              </h4>
              <div className="space-y-2">
                <div className="bg-blue-500/10 rounded-lg px-3 py-2 border border-blue-500/20">
                  <span className="text-blue-300">Python & C Extensions</span>
                </div>
                <div className="bg-purple-500/10 rounded-lg px-3 py-2 border border-purple-500/20">
                  <span className="text-purple-300">Data Structures & Algorithms</span>
                </div>
                <div className="bg-pink-500/10 rounded-lg px-3 py-2 border border-pink-500/20">
                  <span className="text-pink-300">Full Stack & AI Development</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CosmicIdentity;