import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Code, Smartphone, Database, Search, Link2, Briefcase, Terminal, FolderOpen } from 'lucide-react';

const webServices = [
  { title: 'WEB SERVICES', icon: Globe },
  { title: 'WEB DEVELOPMENT', icon: Code },
  { title: 'MOBILE APP DEVELOPMENT', icon: Smartphone },
  { title: 'WEB HOSTING', icon: Database },
  { title: 'SEARCH ENGINE OPTIMIZATION [SEO]', icon: Search },
  { title: 'DOMAIN REGISTRATION', icon: Link2 }
];

const technicalServices = [
  { title: 'BUSINESS UNITS', icon: Briefcase },
  { title: 'SOFTWARE DEVELOPMENT', icon: Terminal },
  { title: 'PORTFOLIO', icon: FolderOpen }
];

const DigitalSolutions = () => {
  return (
    <section id="website" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-light rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-accent rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Digital & Technical Solutions
          </h2>
          <p className="text-lg text-slate-300">
            Empowering your digital presence with modern web technologies and custom software development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Web Services */}
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <Globe className="h-8 w-8 text-brand-light" />
              <h3 className="text-2xl font-bold text-white">Website Services</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {webServices.map((service, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 flex items-center space-x-4 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <div className="bg-brand-primary/20 p-2 rounded-lg">
                    <service.icon className="h-6 w-6 text-brand-light" />
                  </div>
                  <span className="font-medium text-sm sm:text-base text-slate-200">{service.title}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Technical Services */}
          <div id="technical">
            <div className="flex items-center space-x-3 mb-8">
              <Terminal className="h-8 w-8 text-brand-accent" />
              <h3 className="text-2xl font-bold text-white">Technical</h3>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {technicalServices.map((service, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="bg-gradient-to-r from-white/5 to-transparent border border-white/10 border-l-brand-accent border-l-4 rounded-xl p-5 flex items-center space-x-4 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <div className="bg-white/5 p-3 rounded-lg">
                    <service.icon className="h-6 w-6 text-brand-accent" />
                  </div>
                  <span className="font-bold text-lg text-white">{service.title}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalSolutions;
