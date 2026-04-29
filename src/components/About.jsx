import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-brand-primary/10 z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Technology team" 
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Decorative block */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-light/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-brand-accent/10 rounded-full blur-3xl -z-10"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="inline-flex items-center space-x-2 mb-4">
              <span className="w-8 h-[2px] bg-brand-primary"></span>
              <span className="text-brand-primary font-bold uppercase tracking-wider text-sm">About Us</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              Leading Technology Enabler in <span className="text-brand-light">Salem</span>
            </h2>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed border-l-4 border-brand-primary pl-6 py-2 bg-slate-50 italic">
              UNIVERSAL TECHNOLOGY is the leading technology enabler in SALEM that offers innovative and extensive range of SOFTWARE SOLUTIONS and services to consumers.
            </p>

            <div className="space-y-4">
              {[
                "Innovative Software Solutions",
                "Extensive Range of IT Services",
                "Trusted by Consumers in Salem",
                "Expert Technical Support"
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <CheckCircle2 className="h-6 w-6 text-brand-accent" />
                  </div>
                  <p className="text-slate-700 font-medium">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a 
                href="#services" 
                className="px-8 py-3 bg-brand-dark text-white rounded-lg font-semibold hover:bg-brand-primary transition-colors duration-300 shadow-md"
              >
                Discover Our Services
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
