import React from 'react';
import { Mail, Phone, MapPin, Clock, Send, ChevronDown } from 'lucide-react';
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: isMobile ? 0 : -30, y: isMobile ? 10 : 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: isMobile ? 0.3 : 0.6 }}
              className="flex flex-col gap-12"
            >
              <div className="flex flex-col gap-6">
                <h2 className="text-3xl">Get in Touch</h2>
                <p className="text-lg text-body leading-relaxed">
                  Our professional team is standing by to assist you with all your air duct and dryer vent cleaning needs across Georgia.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-4 p-6 bg-background rounded-2xl border border-border">
                  <div className="w-12 h-12 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                    <Phone size={24} />
                  </div>
                  <h4 className="text-lg font-bold">Call Us</h4>
                  <a href="tel:+14708382105" className="text-xl font-bold text-brand-blue hover:text-brand-gold transition-colors">
                    (470) 838-2105
                  </a>
                  <p className="text-sm text-gray-500">Mon-Sat: 7am - 9pm</p>
                </div>

                <div className="flex flex-col gap-4 p-6 bg-background rounded-2xl border border-border">
                  <div className="w-12 h-12 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                    <Mail size={24} />
                  </div>
                  <h4 className="text-lg font-bold">Email Us</h4>
                  <a href="mailto:clondappla@gmail.com" className="text-headline font-semibold hover:text-brand-blue transition-colors">
                    clondappla@gmail.com
                  </a>
                  <p className="text-sm text-gray-500">We reply within 24 hours</p>
                </div>

                <div className="flex flex-col gap-4 p-6 bg-background rounded-2xl border border-border">
                  <div className="w-12 h-12 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                    <MapPin size={24} />
                  </div>
                  <h4 className="text-lg font-bold">Service Area</h4>
                  <p className="text-headline font-semibold">Entire State of Georgia</p>
                  <p className="text-sm text-gray-500">Residential & Commercial</p>
                </div>

                <div className="flex flex-col gap-4 p-6 bg-background rounded-2xl border border-border">
                  <div className="w-12 h-12 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                    <Clock size={24} />
                  </div>
                  <h4 className="text-lg font-bold">Hours</h4>
                  <p className="text-headline font-semibold">Mon - Sat: 7am - 9pm</p>
                  <p className="text-sm text-gray-500">Closed Sundays</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: isMobile ? 0 : 30, y: isMobile ? 10 : 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: isMobile ? 0.3 : 0.6 }}
              className="card-shadow p-8 md:p-12"
            >
              <h3 className="text-2xl mb-8">Request a Free Quote</h3>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-headline">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full bg-background border border-border rounded-lg py-3 px-4 focus:outline-none focus:border-brand-gold transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-headline">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="(555) 000-0000" 
                    className="w-full bg-background border border-border rounded-lg py-3 px-4 focus:outline-none focus:border-brand-gold transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-sm font-bold text-headline">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full bg-background border border-border rounded-lg py-3 px-4 focus:outline-none focus:border-brand-gold transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-sm font-bold text-headline">Service Needed</label>
                  <div className="relative">
                    <select className="w-full bg-background border border-border rounded-lg py-3 px-4 focus:outline-none focus:border-brand-gold transition-colors appearance-none pr-10">
                      <option>Air Duct Cleaning</option>
                      <option>Dryer Vent Cleaning</option>
                      <option>HVAC Inspection</option>
                      <option>Multiple Services</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
                      <ChevronDown size={20} />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-sm font-bold text-headline">Message / Details</label>
                  <textarea 
                    rows={4} 
                    placeholder="Tell us about your needs..." 
                    className="w-full bg-background border border-border rounded-lg py-3 px-4 focus:outline-none focus:border-brand-gold transition-colors"
                  ></textarea>
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="btn-gold w-full py-4 flex items-center justify-center gap-2">
                    <Send size={20} /> Send Request
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
