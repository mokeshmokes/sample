import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Monitor, Server, Shield } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-brand-dark overflow-hidden pt-20">
      {/* Background styling elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-40 -left-40 w-96 h-96 bg-brand-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-40 left-20 w-96 h-96 bg-brand-light rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-brand-dark/95 to-brand-dark" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center">
        <div className="w-full lg:w-1/2 text-center lg:text-left pt-12 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-brand-primary/20 text-brand-accent text-sm font-semibold tracking-wider mb-6 border border-brand-accent/30">
              THE NAME U CAN TRUST
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Computer Repair & Services In <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-light to-brand-accent">Salem</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl mx-auto lg:mx-0">
              Swaminathan Universal Technology is the popular company for computer repair & services in Salem & computer for sales for all laptop brands like Dell, Lenovo, Acer, Sony..etc.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="#services" 
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-lg text-white bg-brand-primary hover:bg-brand-light transition-all duration-300 shadow-lg shadow-brand-primary/30 group"
              >
                Our Services
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-lg text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-300 backdrop-blur-sm"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>

        <div className="w-full lg:w-1/2 mt-16 lg:mt-0 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 glass-effect">
              <img 
                src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Computer repair technician" 
                className="w-full h-auto object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark/80 via-transparent to-brand-light/30" />
            </div>
            
            {/* Floating indicator cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center space-x-3 border border-slate-100 hidden sm:flex"
            >
              <div className="bg-blue-100 p-2 rounded-lg">
                <Monitor className="h-6 w-6 text-brand-primary" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">All Brands</p>
                <p className="text-xs text-slate-500">Sales & Repair</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -top-6 -right-6 bg-brand-dark p-4 rounded-xl shadow-xl flex items-center space-x-3 border border-white/10 hidden sm:flex"
            >
              <div className="bg-white/10 p-2 rounded-lg">
                <Server className="h-6 w-6 text-brand-accent" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">IT Consulting</p>
                <p className="text-xs text-slate-400">Expert Solutions</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
