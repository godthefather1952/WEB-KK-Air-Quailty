import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/#services' },
  { name: 'About Us', href: '/about' },
  { name: 'Reviews', href: '/reviews' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleLinkClick = (href: string) => {
    // If clicking the same page, scroll to top
    if (location.pathname === href && !href.includes('#')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } 
    // If clicking the same hash, scroll to section
    else if (location.pathname === '/' && href === '/#services' && location.hash === '#services') {
      const element = document.getElementById('services');
      if (element) {
        const headerOffset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  return (
    <header className={cn(
      "glass-header transition-all duration-300",
      scrolled ? "py-2" : "py-4"
    )}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link 
          to="/" 
          onClick={() => handleLinkClick('/')}
          className="flex items-center gap-2 group"
        >
          <img 
            src="/public/logo.png" 
            alt="K.K. Air Quality LLC Logo" 
            className="h-12 md:h-16 w-auto object-contain transition-transform group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => handleLinkClick(link.href)}
              className={cn(
                "text-sm font-semibold transition-colors hover:text-brand-gold",
                location.pathname === link.href ? "text-brand-gold" : "text-headline"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <a 
            href="tel:+14708382105" 
            className="flex items-center gap-2 text-brand-blue font-bold hover:text-brand-gold transition-colors"
          >
            <Phone size={18} />
            (470) 838-2105
          </a>
          <Link to="/contact#contact-form" className="btn-gold">
            Book Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-headline"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-border overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={cn(
                    "text-lg font-semibold py-2 border-b border-border/50 transition-colors",
                    location.pathname === link.href ? "text-brand-gold" : "text-headline"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-4 mt-4">
                <a 
                  href="tel:+14708382105" 
                  className="flex items-center justify-center gap-2 text-brand-blue font-bold py-3 border-2 border-brand-blue rounded-lg"
                >
                  <Phone size={18} />
                  (470) 838-2105
                </a>
                <Link to="/contact#contact-form" className="btn-gold text-center">
                  Book Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
