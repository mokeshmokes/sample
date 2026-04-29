import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, MessageCircle, Share2, Users } from 'lucide-react';
const Footer = () => {
  return (
    <footer className="bg-brand-dark pt-16 pb-8 border-t border-white/10 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-bold tracking-tighter text-white">
              <span className="text-brand-light">UNIVERSAL</span> TECHNOLOGY
            </Link>
            <p className="text-sm leading-relaxed">
              The leading technology enabler in SALEM that offers innovative and extensive range of SOFTWARE SOLUTIONS and services to consumers. The name you can trust.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors hover:text-white">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors hover:text-white">
                <MessageCircle className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors hover:text-white">
                <Share2 className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors hover:text-white">
                <Users className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-brand-primary rounded-full"></span>
            </h4>
            <ul className="space-y-3 text-sm">
              <li><a href="/" className="hover:text-brand-light transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-brand-light transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-brand-light transition-colors">IT Consulting</a></li>
              <li><a href="#products" className="hover:text-brand-light transition-colors">Products</a></li>
              <li><a href="#website" className="hover:text-brand-light transition-colors">Website Services</a></li>
              <li><a href="#technical" className="hover:text-brand-light transition-colors">Technical Units</a></li>
              <li><a href="#contact" className="hover:text-brand-light transition-colors">Visit Us</a></li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 relative inline-block">
              IT Services
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-brand-primary rounded-full"></span>
            </h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#services" className="hover:text-brand-light transition-colors">One Time Installation</a></li>
              <li><a href="#services" className="hover:text-brand-light transition-colors">Annual Maintenance</a></li>
              <li><a href="#services" className="hover:text-brand-light transition-colors">Regular Maintenance</a></li>
              <li><a href="#services" className="hover:text-brand-light transition-colors">Oncall Support</a></li>
              <li><a href="#services" className="hover:text-brand-light transition-colors">Remote Management</a></li>
              <li><a href="#services" className="hover:text-brand-light transition-colors">Internet & Intranet</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 relative inline-block">
              Contact Info
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-brand-primary rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 text-brand-light flex-shrink-0 mt-0.5" />
                <span>
                  UNIVERSAL TECHNOLOGY<br/>
                  250/187, GUPTHA NAGAR,<br/>
                  ANGAMMAL COLONY,<br/>
                  SALEM-636009
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-brand-light flex-shrink-0" />
                <span>+91 1234567890</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-brand-light flex-shrink-0" />
                <span>info@swaminathansystems.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} Universal Technology. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-4">
            <a href="#" className="hover:text-brand-light transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-light transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
