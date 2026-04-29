import React from 'react';
import { motion } from 'framer-motion';
import { 
  Headset, 
  Settings, 
  FileText, 
  Wrench, 
  PhoneCall, 
  MonitorSmartphone, 
  Wifi
} from 'lucide-react';

const servicesList = [
  { title: 'IT CONSULTING', icon: Headset, desc: 'Expert guidance for your IT infrastructure and business growth strategy.' },
  { title: 'ONE TIME INSTALLATION SERVICES', icon: Settings, desc: 'Professional setup and configuration for new systems and networks.' },
  { title: 'ANNUAL MAINTENANCE CONTRACT', icon: FileText, desc: 'Comprehensive yearly support plans to keep your systems running flawlessly.' },
  { title: 'REGULAR MAINTENANCE SERVICES', icon: Wrench, desc: 'Periodic checkups and preventive maintenance to avoid unexpected downtime.' },
  { title: 'ONCALL SUPPORT', icon: PhoneCall, desc: 'Immediate technical assistance whenever you face critical IT issues.' },
  { title: 'REMOTE MANAGEMENT IT SERVICES', icon: MonitorSmartphone, desc: 'Proactive remote monitoring and management of your IT environment.' },
  { title: 'INTERNET & INTRANET', icon: Wifi, desc: 'Reliable network solutions for seamless internal and external connectivity.' }
];

const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center space-x-2 mb-4">
            <span className="w-8 h-[2px] bg-brand-primary"></span>
            <span className="text-brand-primary font-bold uppercase tracking-wider text-sm">Our Expertise</span>
            <span className="w-8 h-[2px] bg-brand-primary"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Professional IT Services
          </h2>
          <p className="text-lg text-slate-600">
            Comprehensive technology solutions tailored to meet your business needs, delivered by industry experts.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {servicesList.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-light/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 duration-500"></div>
              
              <div className="w-14 h-14 rounded-lg bg-brand-50 flex items-center justify-center mb-6 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300 relative z-10">
                <service.icon className="h-7 w-7" />
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 mb-3 relative z-10">
                {service.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed relative z-10">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
