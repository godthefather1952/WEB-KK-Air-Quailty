import React from 'react';
import { motion } from 'motion/react';
import { useIsMobile } from '@/hooks/useIsMobile';

const cities = [
  "Atlanta", "Alpharetta", "Marietta", "Savannah", "Augusta", 
  "Macon", "Columbus", "Albany", "Valdosta", "Gainesville", 
  "Rome", "Dalton", "Athens", "Warner Robins", "LaGrange"
];

export default function ServiceAreas() {
  const isMobile = useIsMobile();

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: isMobile ? 0.3 : 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl mb-4">Service Areas</h2>
          <p className="text-lg text-body max-w-2xl mx-auto">
            Serving the entire state of Georgia, including but not limited to:
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: isMobile ? 0.4 : 0.6 }}
          className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-5xl mx-auto"
        >
          {cities.map((city, index) => (
            <motion.div
              key={city}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.3,
                delay: isMobile ? (index % 4) * 0.05 : index * 0.05 
              }}
              className="bg-white border border-border rounded-full px-6 py-3 text-headline font-semibold shadow-sm hover:border-brand-gold hover:text-brand-gold hover:shadow-md transition-all cursor-default"
            >
              {city}
            </motion.div>
          ))}
        </motion.div>
        
        <div className="mt-12 text-center">
          <p className="text-body font-medium">
            Don't see your city? <span className="text-brand-blue">We likely still serve your area!</span> Give us a call to confirm.
          </p>
        </div>
      </div>
    </section>
  );
}
