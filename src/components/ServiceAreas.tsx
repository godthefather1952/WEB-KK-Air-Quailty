import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { useIsMobile } from '@/hooks/useIsMobile';

const cities = [
  "Atlanta", "Alpharetta", "Marietta", "Savannah", "Augusta", 
  "Macon", "Columbus", "Albany", "Valdosta", "Gainesville", 
  "Rome", "Dalton", "Athens", "Warner Robins", "LaGrange",
  "Sandy Springs", "Roswell", "Johns Creek", "Warner Robins", "Smyrna"
];

// Duplicate cities to ensure smooth infinite scroll
const scrollingCities = [...cities, ...cities, ...cities];

export default function ServiceAreas() {
  const isMobile = useIsMobile();

  return (
    <section className="py-24 bg-background overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: isMobile ? 0.3 : 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl mb-4">Service Areas</h2>
          <p className="text-lg text-body max-w-2xl mx-auto">
            Serving the entire state of Georgia. We bring clean air to your doorstep.
          </p>
        </motion.div>
      </div>

      <div className="relative flex flex-col gap-8 md:gap-12 py-10">
        {/* Fixed Map Pin Icon */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <div className="bg-brand-blue text-white p-3 md:p-4 rounded-full shadow-2xl border-4 border-white animate-bounce-slow">
            <MapPin size={isMobile ? 24 : 32} fill="currentColor" />
          </div>
        </div>

        {/* Scrolling Rows */}
        <div className="flex flex-col gap-4 md:gap-8 overflow-hidden">
          {/* Row 1 */}
          <div className="flex whitespace-nowrap">
            <motion.div
              animate={{ x: [0, -1000] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 40,
                  ease: "linear",
                },
              }}
              className="flex items-center gap-8 md:gap-16 pr-8 md:pr-16"
            >
              {scrollingCities.map((city, i) => (
                <React.Fragment key={`${city}-${i}`}>
                  <span className="text-2xl md:text-5xl font-bold text-headline/20 uppercase tracking-tighter">
                    {city}
                  </span>
                  <span className="text-brand-gold text-xl md:text-3xl">•</span>
                </React.Fragment>
              ))}
            </motion.div>
          </div>

          {/* Row 2 (Mobile only or different speed/direction) */}
          <div className="flex whitespace-nowrap">
            <motion.div
              animate={{ x: [-1000, 0] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 50,
                  ease: "linear",
                },
              }}
              className="flex items-center gap-8 md:gap-16 pr-8 md:pr-16"
            >
              {[...scrollingCities].reverse().map((city, i) => (
                <React.Fragment key={`${city}-rev-${i}`}>
                  <span className="text-2xl md:text-5xl font-bold text-headline/20 uppercase tracking-tighter">
                    {city}
                  </span>
                  <span className="text-brand-gold text-xl md:text-3xl">•</span>
                </React.Fragment>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 mt-12 text-center relative z-10">
        <Link to="/contact" className="inline-block group">
          <p className="text-body font-medium transition-colors group-hover:text-brand-blue cursor-pointer">
            Don't see your city? <span className="text-brand-blue font-bold underline decoration-brand-blue/30 underline-offset-4 group-hover:decoration-brand-blue transition-all">We likely still serve your area!</span> Give us a call to confirm.
          </p>
        </Link>
      </div>
    </section>
  );
}
