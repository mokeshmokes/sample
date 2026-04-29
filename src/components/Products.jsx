import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Laptop, Server, ShieldCheck, HardDrive, Printer, Router, Camera } from 'lucide-react';

const productsList = [
  { title: 'DESKTOP', icon: Monitor },
  { title: 'LAPTOP', icon: Laptop },
  { title: 'SERVER', icon: Server },
  { title: 'FIREWALL', icon: ShieldCheck },
  { title: 'NETWORK ATTACHED STORAGE – NAS', icon: HardDrive },
  { title: 'PRINTER', icon: Printer },
  { title: 'ROUTER & SWITCHES', icon: Router },
  { title: 'CCTV', icon: Camera }
];

const Products = () => {
  return (
    <section id="products" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 mb-4">
              <span className="w-8 h-[2px] bg-brand-primary"></span>
              <span className="text-brand-primary font-bold uppercase tracking-wider text-sm">Hardware & Sales</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Our Products
            </h2>
          </div>
          <p className="text-lg text-slate-600 max-w-lg border-l-4 border-brand-accent pl-4">
            We provide top-tier hardware from leading brands to ensure performance, security, and reliability for your personal or business needs.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {productsList.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-slate-50 rounded-2xl p-6 text-center shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group cursor-pointer"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-white shadow-md flex items-center justify-center mb-4 group-hover:bg-brand-primary transition-colors duration-300">
                <product.icon className="h-8 w-8 text-brand-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-slate-800 group-hover:text-brand-primary transition-colors">
                {product.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
