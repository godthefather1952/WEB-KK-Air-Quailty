import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';

function FooterForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      source: 'Footer Form'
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
        setTimeout(() => setStatus('idle'), 5000);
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
      <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 flex items-center gap-3 text-green-400">
        <CheckCircle2 size={20} />
        <span className="text-sm font-medium">Request sent successfully!</span>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
      <input 
        type="text" 
        name="name"
        required
        placeholder="Your Name" 
        className="bg-white/10 border border-white/20 rounded-lg py-2 px-4 text-white placeholder:text-gray-400 focus:outline-none focus:border-brand-gold transition-colors"
      />
      <input 
        type="tel" 
        name="phone"
        required
        placeholder="Phone Number" 
        className="bg-white/10 border border-white/20 rounded-lg py-2 px-4 text-white placeholder:text-gray-400 focus:outline-none focus:border-brand-gold transition-colors"
      />
      <button 
        type="submit" 
        disabled={status === 'loading'}
        className="btn-gold w-full py-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? 'Sending...' : 'Send Request'}
      </button>
      {status === 'error' && (
        <p className="text-xs text-red-400">Error sending request. Please try again.</p>
      )}
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="bg-footer text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="/public/logo.png" 
                alt="K.K. Air Quality LLC Logo" 
                className="h-12 w-auto object-contain brightness-0 invert"
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="text-gray-300 leading-relaxed">
              Serving the entire state of Georgia with premium air duct and dryer vent cleaning services. We prioritize your health and safety.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-brand-gold">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/reviews" className="text-gray-300 hover:text-white transition-colors">Customer Reviews</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-brand-gold">Contact Info</h4>
            <ul className="flex flex-col gap-6">
              <li className="flex items-start gap-3">
                <Phone className="text-brand-gold shrink-0" size={20} />
                <div className="flex flex-col">
                  <span className="text-sm text-gray-400">Call Us Anytime</span>
                  <a href="tel:+14708382105" className="text-lg font-bold hover:text-brand-gold transition-colors">
                    (470) 838-2105
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-brand-gold shrink-0" size={20} />
                <div className="flex flex-col">
                  <span className="text-sm text-gray-400">Email Us</span>
                  <a href="mailto:clondappla@gmail.com" className="font-semibold hover:text-brand-gold transition-colors">
                    clondappla@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-gold shrink-0" size={20} />
                <div className="flex flex-col">
                  <span className="text-sm text-gray-400">Service Area</span>
                  <span className="font-semibold">Serving All of Georgia</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter/Form */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-brand-gold">Get a Free Quote</h4>
            <FooterForm />
            <div className="mt-6 pt-6 border-t border-white/10 flex flex-col items-center gap-2">
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Busy Now?</p>
              <a 
                href="https://calendly.com/kkairquality/30min?back=1&month=2026-04"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center bg-white text-brand-blue hover:bg-brand-gold hover:text-white py-2 rounded-full text-sm font-bold transition-all duration-300 shadow-sm"
              >
                Schedule Call
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} K.K. Air Quality LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
