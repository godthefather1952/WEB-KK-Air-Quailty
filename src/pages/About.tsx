import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Users, Award, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { useIsMobile } from '@/hooks/useIsMobile';
import herodefault from '@/assets/herodefault.jpg';

export default function About() {
  const isMobile = useIsMobile();

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="bg-brand-blue py-20 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: isMobile ? 0.3 : 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl text-white mb-6">About Us</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Dedicated to improving indoor air quality and home safety for Georgia families since 2010.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: isMobile ? 0 : -30, y: isMobile ? 10 : 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: isMobile ? 0.3 : 0.6 }}
              className="flex flex-col gap-8"
            >
              <div className="flex flex-col gap-4">
                <span className="text-brand-gold font-bold tracking-widest uppercase text-sm">Our Mission</span>
                <h2 className="text-3xl md:text-4xl">Clean Air, Safe Homes, Better Living</h2>
                <p className="text-lg text-body leading-relaxed">
                  At K.K. Air Quality LLC, our mission is simple: to provide the highest quality cleaning services that protect your health and your home. We believe that everyone deserves to breathe clean air and live in a safe environment.
                </p>
                <p className="text-lg text-body leading-relaxed">
                  We started as a small family business and have grown to serve the entire state of Georgia, but we've never lost our commitment to personal service and professional excellence.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <span className="text-4xl font-bold text-brand-blue">20+</span>
                  <span className="text-sm font-bold text-headline uppercase tracking-wider">Years Experience</span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-4xl font-bold text-brand-blue">10k+</span>
                  <span className="text-sm font-bold text-headline uppercase tracking-wider">Happy Homes</span>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: isMobile ? 1 : 0.9, y: isMobile ? 10 : 0 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: isMobile ? 0.3 : 0.6 }}
              className="relative"
            >
              <img 
                src={herodefault} 
                alt="Our professional team" 
                className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Why Choose Us?</h2>
            <p className="text-lg text-body max-w-2xl mx-auto">
              We pride ourselves on our core values that drive everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Unmatched Quality", desc: "We use industrial-grade equipment and proven techniques for a deeper clean." },
              { icon: Users, title: "Expert Technicians", desc: "Our team is highly trained, background-checked, and professional." },
              { icon: Award, title: "Licensed & Insured", desc: "Full protection for your home and peace of mind for you." },
              { icon: Target, title: "Customer Focused", desc: "Your satisfaction is our top priority. We're not done until you're happy." }
            ].map((value, i) => (
              <div key={i} className="card-shadow p-8 flex flex-col gap-4 text-center items-center">
                <div className="w-16 h-16 rounded-full bg-brand-blue/5 flex items-center justify-center text-brand-blue mb-2">
                  <value.icon size={32} />
                </div>
                <h3 className="text-xl">{value.title}</h3>
                <p className="text-body text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto flex flex-col gap-8">
            <h2 className="text-3xl md:text-4xl">Experience the K.K. Air Quality Difference</h2>
            <p className="text-lg text-body">
              Join the thousands of Georgia homeowners who trust us with their air quality and safety.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://calendly.com/kkairquality/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-10 py-4 text-center"
              >
                Schedule Call
              </a>
              <Link to="/#services" className="btn-blue px-10 py-4 text-center">View Our Services</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
