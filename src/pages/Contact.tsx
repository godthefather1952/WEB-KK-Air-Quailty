import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, ChevronDown, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useIsMobile } from '@/hooks/useIsMobile';

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      service: formData.get('service'),
      message: formData.get('message'),
      source: 'Contact Page Form'
    };

    try {
      const response = await fetch('/api/send-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (result.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error('Submit error:', err);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center gap-6">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-green-600">
          <CheckCircle2 size={48} />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl font-bold text-headline">Thank You!</h3>
          <p className="text-body">Your request has been sent successfully. We'll get back to you shortly.</p>
        </div>
        <button 
          onClick={() => setStatus('idle')}
          className="btn-blue px-8 py-3"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-bold text-headline">Full Name</label>
        <input 
          type="text" 
          name="name"
          required
          placeholder="John Doe" 
          className="w-full bg-background border border-border rounded-lg py-3 px-4 focus:outline-none focus:border-brand-gold transition-colors"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-bold text-headline">Phone Number</label>
        <input 
          type="tel" 
          name="phone"
          required
          placeholder="(555) 000-0000" 
          className="w-full bg-background border border-border rounded-lg py-3 px-4 focus:outline-none focus:border-brand-gold transition-colors"
        />
      </div>
      <div className="flex flex-col gap-2 md:col-span-2">
        <label className="text-sm font-bold text-headline">Email Address</label>
        <input 
          type="email" 
          name="email"
          required
          placeholder="john@example.com" 
          className="w-full bg-background border border-border rounded-lg py-3 px-4 focus:outline-none focus:border-brand-gold transition-colors"
        />
      </div>
      <div className="flex flex-col gap-2 md:col-span-2">
        <label className="text-sm font-bold text-headline">Service Needed</label>
        <div className="relative">
          <select 
            name="service"
            className="w-full bg-background border border-border rounded-lg py-3 px-4 focus:outline-none focus:border-brand-gold transition-colors appearance-none pr-10"
          >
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
          name="message"
          rows={4} 
          placeholder="Tell us about your needs..." 
          className="w-full bg-background border border-border rounded-lg py-3 px-4 focus:outline-none focus:border-brand-gold transition-colors"
        ></textarea>
      </div>
      <div className="md:col-span-2">
        <button 
          type="submit" 
          disabled={status === 'loading'}
          className="btn-gold w-full py-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send size={20} /> {status === 'loading' ? 'Sending...' : 'Send Request'}
        </button>
        {status === 'error' && (
          <p className="text-sm text-red-500 mt-2 text-center">Error sending request. Please try again.</p>
        )}
        <div className="mt-8 pt-8 border-t border-border flex flex-col items-center gap-3">
          <p className="text-sm text-body font-bold uppercase tracking-widest">Busy Now?</p>
          <a 
            href="https://calendly.com/kkairquality/30min?back=1&month=2026-04"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-brand-blue text-white hover:bg-brand-gold px-12 py-4 rounded-full text-lg font-bold transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Schedule Call
          </a>
        </div>
      </div>
    </form>
  );
}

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
              id="contact-form"
              initial={{ opacity: 0, x: isMobile ? 0 : 30, y: isMobile ? 10 : 0 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: isMobile ? 0.3 : 0.6 }}
              className="card-shadow p-8 md:p-12"
            >
              <h3 className="text-2xl mb-8">Request a Free Quote</h3>
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
