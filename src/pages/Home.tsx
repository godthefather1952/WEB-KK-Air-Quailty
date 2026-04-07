import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone, Star, Flame, Wind, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/useIsMobile';
import TrustBar from '@/components/TrustBar';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import ServiceAreas from '@/components/ServiceAreas';
import FAQ from '@/components/FAQ';

const services = [
  {
    title: "Air Duct Cleaning",
    description: "We remove dust and allergens to improve airflow and indoor air quality.",
    image: "https://picsum.photos/seed/ducts/600/400",
    link: "/services/air-duct-cleaning"
  },
  {
    title: "Dryer Vent Cleaning",
    description: "We remove lint buildup to reduce fire risk and improve dryer efficiency.",
    image: "https://picsum.photos/seed/dryer/600/400",
    link: "/services/dryer-vent-cleaning"
  },
  {
    title: "HVAC Inspection",
    description: "We inspect systems to prevent costly issues and ensure peak performance.",
    image: "https://picsum.photos/seed/hvac/600/400",
    link: "/services/hvac-inspection"
  }
];

const beforeAfterCards = [
  {
    type: "Before",
    text: "Lint buildup creates a serious fire hazard",
    status: "danger",
    icon: Flame
  },
  {
    type: "After",
    text: "Cleaning reduces fire risk",
    status: "success",
    icon: ShieldCheck
  },
  {
    type: "Before",
    text: "Dust and allergens circulate",
    status: "danger",
    icon: Wind
  },
  {
    type: "After",
    text: "Cleaner ducts improve air quality",
    status: "success",
    icon: Sparkles
  }
];

export default function Home() {
  const isMobile = useIsMobile();

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-8 pb-12 md:pt-24 md:pb-32">
        <div className="container mx-auto px-3 md:px-6">
          <div className="grid grid-cols-2 gap-3 sm:gap-6 md:gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: isMobile ? 0 : -30, y: isMobile ? 10 : 0 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: isMobile ? 0.3 : 0.6 }}
              className="flex flex-col gap-3 sm:gap-5 md:gap-8"
            >
              <div className="flex flex-col gap-1.5 sm:gap-3 md:gap-4">
                <span className="text-brand-gold font-bold tracking-widest uppercase text-[8px] sm:text-[10px] md:text-sm">Premium Cleaning Services</span>
                <h1 className="text-lg sm:text-2xl md:text-4xl lg:text-6xl leading-tight">
                  Professional Air Duct &<br />
                  Dryer Vent Cleaning
                </h1>
                <p className="text-[10px] sm:text-xs md:text-lg lg:text-xl text-body leading-relaxed max-w-xl">
                  Improve your air quality, increase airflow, and reduce fire risks — all in one professional visit.
                </p>
              </div>

              <ul className="grid grid-cols-1 xl:grid-cols-2 gap-1.5 sm:gap-2 md:gap-4">
                {[
                  "Cleaner air for your family",
                  "Reduced fire hazards",
                  "Better HVAC performance",
                  "Improved airflow"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-1.5 sm:gap-2 md:gap-3 text-[9px] sm:text-[11px] md:text-base text-headline font-semibold">
                    <CheckCircle2 className="text-brand-gold w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 shrink-0" />
                    <span className="leading-tight">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col xl:flex-row gap-2 sm:gap-3 md:gap-4">
                <Link to="/contact#contact-form" className="btn-gold px-2 py-1.5 sm:px-4 sm:py-2 md:px-8 md:py-4 text-center text-[9px] sm:text-[11px] md:text-base">
                  Book Now
                </Link>
                <Link to="/contact#contact-form" className="btn-blue px-2 py-1.5 sm:px-4 sm:py-2 md:px-8 md:py-4 text-center text-[9px] sm:text-[11px] md:text-base">
                  Get Free Quote
                </Link>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-[8px] sm:text-[10px] md:text-xs text-brand-blue font-bold uppercase tracking-wider">Busy Now?</p>
                <a 
                  href="https://calendly.com/kkairquality/30min?back=1&month=2026-04"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-brand-gold text-white hover:bg-brand-blue px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-3 rounded-full text-[9px] sm:text-[11px] md:text-sm font-bold transition-all duration-300 shadow-md w-fit"
                >
                  Schedule Call
                </a>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 md:gap-4 pt-1 sm:pt-2 md:pt-4">
                <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-12 md:h-12 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                  <Phone className="w-3 h-3 sm:w-4 sm:h-4 md:w-6 md:h-6" />
                </div>
                <div className="flex flex-col">
                  <a href="tel:+14708382105" className="text-[11px] sm:text-sm md:text-xl font-bold text-headline hover:text-brand-blue transition-colors">
                    (470) 838-2105
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: isMobile ? 1 : 0.9, y: isMobile ? 10 : 0 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: isMobile ? 0.3 : 0.6, delay: isMobile ? 0.1 : 0.2 }}
              className="relative flex justify-end"
            >
              <div className="relative w-full max-w-md">
                <div className="absolute -inset-2 sm:-inset-3 md:-inset-4 bg-brand-gold/10 rounded-xl sm:rounded-2xl md:rounded-3xl -rotate-3 -z-10"></div>
                <img 
                  src="/public/herodefault.jpg" 
                  alt="Professional technician cleaning a vent with specialized equipment" 
                  className="rounded-lg sm:rounded-xl md:rounded-2xl shadow-xl md:shadow-2xl w-full object-cover aspect-[3/4] lg:aspect-auto"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 md:-bottom-6 md:-left-6 bg-white p-1.5 sm:p-3 md:p-6 rounded-md sm:rounded-lg md:rounded-xl shadow-md md:shadow-xl border border-border flex items-center gap-1 sm:gap-2 md:gap-4">
                  <div className="flex text-brand-gold">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-2 h-2 sm:w-3 sm:h-3 md:w-5 md:h-5" fill="currentColor" />
                    ))}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-headline leading-tight text-[7px] sm:text-[9px] md:text-base">5-Star Rated</span>
                    <span className="text-[5px] sm:text-[7px] md:text-xs text-gray-500 font-medium tracking-wide uppercase">Service</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* Before/After Section */}
      <section className="py-24 bg-background">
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
                <h2 className="text-3xl md:text-4xl">See the Difference Instantly</h2>
                <p className="text-lg text-body">
                  Years of dust, debris, and lint removed in one professional cleaning. Our process is thorough and visible.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {beforeAfterCards.map((card, i) => {
                  const Icon = card.icon;
                  return (
                    <div key={i} className="card-shadow p-6 flex flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <Icon 
                          className={cn(
                            "shrink-0",
                            card.type === "Before" ? "text-red-500" : "text-emerald-500"
                          )} 
                          size={20} 
                        />
                        <span className={cn(
                          "text-xs font-bold uppercase tracking-widest",
                          card.type === "Before" ? "text-red-500" : "text-emerald-500"
                        )}>
                          {card.type}
                        </span>
                      </div>
                      <p className="font-bold text-headline">{card.text}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: isMobile ? 1 : 0.9, y: isMobile ? 10 : 0 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: isMobile ? 0.3 : 0.6 }}
              className="flex flex-col gap-4"
            >
              <BeforeAfterSlider 
                beforeImage="/public/before.jpg"
                afterImage="/public/after.jpg"
              />
              <p className="text-center text-sm text-gray-500 italic">Drag the slider to compare</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: isMobile ? 0.3 : 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl mb-4">Breathe Easy with Our Expert Cleaning</h2>
            <p className="text-lg text-body max-w-2xl mx-auto">
              Professional cleaning that improves air quality, safety, and performance for your home or business.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: isMobile ? 10 : 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: isMobile ? 0.3 : 0.5, 
                  delay: isMobile ? 0 : i * 0.1 
                }}
                whileHover={isMobile ? {} : { y: -10 }}
                className="card-shadow flex flex-col h-full"
              >
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-56 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="p-8 flex flex-col gap-4 flex-grow">
                  <h3 className="text-xl">{service.title}</h3>
                  <p className="text-body leading-relaxed">{service.description}</p>
                  <Link 
                    to={service.link} 
                    className="mt-auto flex items-center gap-2 text-brand-blue font-bold hover:text-brand-gold transition-colors"
                  >
                    Learn More <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ServiceAreas />

      <FAQ />

      {/* Final CTA Section */}
      <section className="py-24 bg-brand-blue text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 translate-x-1/2"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center flex flex-col gap-8">
            <h2 className="text-3xl md:text-5xl text-white">Ready to Breathe Cleaner Air?</h2>
            <p className="text-xl text-blue-100">
              Book your service or request a free quote today. Our team is ready to serve you anywhere in Georgia.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/contact#contact-form" className="btn-gold px-10 py-4 text-lg w-full sm:w-auto">
                Book Now
              </Link>
              <Link to="/contact#contact-form" className="bg-white text-brand-blue hover:bg-blue-50 font-bold py-4 px-10 rounded-lg transition-all w-full sm:w-auto">
                Get Free Quote
              </Link>
            </div>

            <div className="flex flex-col items-center gap-2">
              <p className="text-sm text-blue-200 font-medium uppercase tracking-wider">Busy Now?</p>
              <a 
                href="https://calendly.com/kkairquality/30min?back=1&month=2026-04"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-white text-brand-blue hover:bg-brand-gold hover:text-white px-8 py-3 rounded-full text-base font-bold transition-all duration-300 shadow-lg"
              >
                Schedule Call
              </a>
            </div>

            <div className="flex flex-col items-center gap-2 pt-4">
              <span className="text-blue-200 font-medium">Or give us a call at</span>
              <a href="tel:+14708382105" className="text-3xl md:text-4xl font-bold text-white hover:text-brand-gold transition-colors">
                (470) 838-2105
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
