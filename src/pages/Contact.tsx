import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, ChevronDown, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useIsMobile } from '@/hooks/useIsMobile';

export default function Contact() {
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
            <h1 className="text-4xl md:text-5xl text-white mb-6">Contact Us</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Have questions or ready to book? We're here to help. Reach out to us today for a free inspection and quote.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: isMobile ? 0.3 : 0.6 }}
              className="flex flex-col gap-12"
            >
              <div className="flex flex-col gap-6 text-center">
                <h2 className="text-3xl md:text-4xl">Get in Touch</h2>
                <p className="text-lg text-body leading-relaxed max-w-2xl mx-auto">
                  Our professional team is standing by to assist you with all your air duct and dryer vent cleaning needs across Georgia.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <a href="tel:+14708382105" className="flex flex-col gap-4 p-6 bg-background rounded-2xl border border-border text-center items-center hover:border-brand-blue hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors">
                    <Phone size={24} />
                  </div>
                  <h4 className="text-lg font-bold">Call Us</h4>
                  <span className="text-xl font-bold text-brand-blue group-hover:text-brand-gold transition-colors">
                    (470) 838-2105
                  </span>
                  <p className="text-sm text-gray-500">Mon-Sat: 7am - 9pm</p>
                </a>

                <a href="mailto:info@kkairquality.com" className="flex flex-col gap-4 p-6 bg-background rounded-2xl border border-border text-center items-center hover:border-brand-blue hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors">
                    <Mail size={24} />
                  </div>
                  <h4 className="text-lg font-bold">Email Us</h4>
                  <span className="text-headline font-semibold group-hover:text-brand-blue transition-colors">
                    info@kkairquality.com
                  </span>
                  <p className="text-sm text-gray-500">We reply within 24 hours</p>
                </a>

                <div className="flex flex-col gap-4 p-6 bg-background rounded-2xl border border-border text-center items-center">
                  <div className="w-12 h-12 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                    <MapPin size={24} />
                  </div>
                  <h4 className="text-lg font-bold">Service Area</h4>
                  <p className="text-headline font-semibold">Entire State of Georgia</p>
                  <p className="text-sm text-gray-500">Residential & Commercial</p>
                </div>

                <div className="flex flex-col gap-4 p-6 bg-background rounded-2xl border border-border text-center items-center">
                  <div className="w-12 h-12 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                    <Clock size={24} />
                  </div>
                  <h4 className="text-lg font-bold">Hours</h4>
                  <p className="text-headline font-semibold">Mon - Sat: 7am - 9pm</p>
                  <p className="text-sm text-gray-500">Closed Sundays</p>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-border flex flex-col items-center gap-6 text-center">
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl font-bold text-headline">Prefer to Schedule a Call?</h3>
                  <p className="text-body max-w-md mx-auto">Pick a time that works best for you and we'll call you to discuss your needs.</p>
                </div>
                <a 
                  href="https://calendly.com/kkairquality/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-brand-blue text-white hover:bg-brand-gold px-12 py-4 rounded-full text-lg font-bold transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Schedule Call
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
