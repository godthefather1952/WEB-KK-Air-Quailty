import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-footer text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="/logo.png" 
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
                  <a href="mailto:info@georgiaairvent.com" className="font-semibold hover:text-brand-gold transition-colors">
                    info@georgiaairvent.com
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
            <form className="flex flex-col gap-3">
              <input 
                type="text" 
                placeholder="Your Name" 
                className="bg-white/10 border border-white/20 rounded-lg py-2 px-4 text-white placeholder:text-gray-400 focus:outline-none focus:border-brand-gold transition-colors"
              />
              <input 
                type="tel" 
                placeholder="Phone Number" 
                className="bg-white/10 border border-white/20 rounded-lg py-2 px-4 text-white placeholder:text-gray-400 focus:outline-none focus:border-brand-gold transition-colors"
              />
              <button type="submit" className="btn-gold w-full py-2">
                Send Request
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© 2026 Georgia Air Duct & Dryer Vent Cleaning. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
