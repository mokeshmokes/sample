import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center space-x-2 mb-4">
            <span className="w-8 h-[2px] bg-brand-primary"></span>
            <span className="text-brand-primary font-bold uppercase tracking-wider text-sm">Contact Us</span>
            <span className="w-8 h-[2px] bg-brand-primary"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-slate-600">
            Have a question or need our services? We're here to help. Reach out to us today.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
          {/* Contact Info Panel */}
          <div className="w-full lg:w-2/5 bg-brand-dark p-10 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-primary/20 rounded-full blur-3xl" />
            
            <h3 className="text-2xl font-bold mb-6 relative z-10">Contact Information</h3>
            <p className="text-slate-300 mb-10 relative z-10">
              Fill up the form and our team will get back to you within 24 hours.
            </p>

            <div className="space-y-8 relative z-10">
              <div className="flex items-start space-x-4">
                <div className="bg-brand-primary/20 p-3 rounded-lg flex-shrink-0">
                  <MapPin className="h-6 w-6 text-brand-light" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">UNIVERSAL TECHNOLOGY</h4>
                  <p className="text-slate-300 leading-relaxed text-sm">
                    250/187, GUPTHA NAGAR, <br/>
                    ANGAMMAL COLONY, <br/>
                    SALEM-636009 <br/>
                    LAND MARK : NEAR KRISHNA MEDICALS.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-brand-primary/20 p-3 rounded-lg flex-shrink-0">
                  <Mail className="h-6 w-6 text-brand-light" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email Us</h4>
                  <p className="text-slate-300 text-sm">
                    info@swaminathansystems.com
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-brand-primary/20 p-3 rounded-lg flex-shrink-0">
                  <Phone className="h-6 w-6 text-brand-light" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Call Us</h4>
                  <p className="text-slate-300 text-sm">
                    +91 (Contact Available on Website)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="w-full lg:w-3/5 p-10">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows="4" 
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all bg-slate-50 focus:bg-white resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                className="w-full flex justify-center items-center py-4 px-6 border border-transparent rounded-lg shadow-sm text-base font-bold text-white bg-brand-primary hover:bg-brand-dark transition-colors duration-300"
              >
                Send Message
                <Send className="ml-2 h-5 w-5" />
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
