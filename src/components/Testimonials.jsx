import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  "They are very professional and do what… They are very professional and do what they say. You will not be disappointed. Develops constructive working relationships with clients.",
  "Excellent Service, Superb Product, 100% Satisfaction shows willingness to go extra mile during peak of work",
  "Its amazing and excellent service Best Service Provider in SALEMEffective communicator and good demonstrator.",
  "capable of translating vision in to actions.Super thankful for your service! My computer works smoother than ever. The tech is very skilled, appreciate that patience and hard work you put into fixing my computer. Thank you thank you thank you!",
  "The team managed to fix a computer we were told was beyond fixing and we are grateful! Displays strong work ethic and sets",
  "Great Service provided. Knowledgeable and helpful. consistently delivers beyond expectations.",
  "The service at this place is great. They are very expensive but if you have an issue and they say they can fix it. They fix it!!! Always addresses underlying causes of problems and solve it successfully",
  "Great deal and great company I'm very happy with all of your products thank you.willing to experiment fresh approaches and ideas.",
  "Able to handle difficult customers and situations.Great service at great prices. Check them out with your faulty pc/laptop; you won't regret it."
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-brand-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center space-x-2 mb-4">
            <span className="w-8 h-[2px] bg-brand-primary"></span>
            <span className="text-brand-primary font-bold uppercase tracking-wider text-sm">Testimonials</span>
            <span className="w-8 h-[2px] bg-brand-primary"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-slate-600">
            Don't just take our word for it. Here is what our valued customers have to say about our services.
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((text, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index % 3 * 0.1 }}
              className="break-inside-avoid bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 relative group"
            >
              <Quote className="absolute top-4 right-4 h-12 w-12 text-brand-primary/10 group-hover:text-brand-primary/20 transition-colors" />
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed italic relative z-10">
                "{text}"
              </p>
              
              <div className="mt-6 flex items-center">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-primary to-brand-light flex items-center justify-center text-white font-bold text-sm">
                  C
                </div>
                <div className="ml-3">
                  <p className="text-sm font-bold text-slate-900">Valued Client</p>
                  <p className="text-xs text-slate-500">Verified Customer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
