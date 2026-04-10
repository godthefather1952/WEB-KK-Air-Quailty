import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Phone, ArrowRight, ShieldCheck, Zap, Wind, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { useIsMobile } from '@/hooks/useIsMobile';
import heroinspect from '@/assets/heroinspect.png';
import dryervent from '@/assets/dryervent.jpg';
import airduct from '@/assets/airduct.jpg';
import afterImg from '@/assets/after.jpg';

const serviceData: Record<string, any> = {
  'air-duct-cleaning': {
    title: "Air Duct Cleaning",
    heroImage: airduct,
    description: "Professional air duct cleaning removes years of dust, allergens, and debris from your HVAC system, ensuring you and your family breathe the cleanest air possible.",
    signs: [
      "Visible dust buildup on vent covers",
      "Unexplained allergies or respiratory issues",
      "Dust settling quickly after cleaning",
      "Uneven airflow between rooms",
      "Musty or stale odors when HVAC is running"
    ],
    benefits: [
      { icon: Wind, title: "Improved Air Quality", desc: "Removes pollen, pet dander, and dust mites." },
      { icon: Zap, title: "Energy Efficiency", desc: "Clean ducts allow your HVAC to work less hard." },
      { icon: ShieldCheck, title: "System Longevity", desc: "Reduces wear and tear on your expensive HVAC system." }
    ],
    process: [
      "Initial inspection of the entire ductwork system.",
      "Sealing of all registers to create negative pressure.",
      "High-powered vacuum extraction of all debris.",
      "Agitation tools used to loosen stubborn buildup.",
      "Final inspection and optional sanitization."
    ]
  },
  'dryer-vent-cleaning': {
    title: "Dryer Vent Cleaning",
    heroImage: dryervent,
    description: "Lint buildup in dryer vents is a leading cause of house fires. Our professional cleaning service removes this hazard while improving your dryer's performance.",
    signs: [
      "Clothes taking longer than one cycle to dry",
      "Dryer or clothes feel unusually hot",
      "Burning smell while the dryer is running",
      "Lint visible around the outside vent opening",
      "It's been more than a year since your last cleaning"
    ],
    benefits: [
      { icon: Flame, title: "Fire Prevention", desc: "Eliminates the primary fuel source for dryer fires." },
      { icon: Zap, title: "Faster Drying", desc: "Reduces drying time by up to 50%." },
      { icon: ShieldCheck, title: "Lower Energy Bills", desc: "Your dryer runs more efficiently and uses less power." }
    ],
    process: [
      "Airflow measurement before cleaning.",
      "Mechanical brush cleaning of the entire ductwork line.",
      "Vacuum removal of all loosened lint.",
      "Cleaning of the transition duct and lint trap area.",
      "Final airflow test to confirm maximum efficiency."
    ]
  },
  'hvac-inspection': {
    title: "HVAC Inspection",
    heroImage: heroinspect,
    description: "Prevent costly breakdowns and ensure your system is running at peak performance with our comprehensive HVAC inspection and maintenance service.",
    signs: [
      "Unusual noises coming from the unit",
      "System cycling on and off too frequently",
      "Rising energy bills without increased usage",
      "Inconsistent temperatures throughout the home",
      "The unit is more than 10 years old"
    ],
    benefits: [
      { icon: ShieldCheck, title: "Prevent Breakdowns", desc: "Catch small issues before they become expensive repairs." },
      { icon: Zap, title: "Peak Performance", desc: "Ensures your system is calibrated for maximum output." },
      { icon: Wind, title: "Comfort Control", desc: "Better temperature and humidity management." }
    ],
    process: [
      "Comprehensive check of all mechanical components.",
      "Electrical connection and voltage testing.",
      "Refrigerant level and pressure check.",
      "Condensate drain line inspection and clearing.",
      "Thermostat calibration and operation test."
    ]
  }
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = serviceData[slug || 'air-duct-cleaning'];
  const isMobile = useIsMobile();

  if (!service) return <div>Service not found</div>;

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative h-[400px] md:h-[500px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={service.heroImage} 
            alt={service.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-headline/70"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: isMobile ? 0.3 : 0.6 }}
            className="max-w-3xl"
          >
            <Link to="/#services" className="text-brand-gold font-bold mb-4 flex items-center gap-2">
              <ArrowRight className="rotate-180" size={18} /> Back to Services
            </Link>
            <h1 className="text-4xl md:text-6xl text-white mb-6">{service.title}</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 flex flex-col gap-12">
              {/* Signs */}
              <div className="flex flex-col gap-6">
                <h2 className="text-3xl">Signs You Need This Service</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.signs.map((sign: string, i: number) => (
                    <div key={i} className="flex items-start gap-3 p-4 bg-background rounded-xl border border-border">
                      <CheckCircle2 className="text-brand-gold shrink-0 mt-1" size={20} />
                      <span className="font-semibold text-headline">{sign}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className="flex flex-col gap-6">
                <h2 className="text-3xl">Key Benefits</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {service.benefits.map((benefit: any, i: number) => (
                    <div key={i} className="flex flex-col gap-3">
                      <div className="w-12 h-12 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                        <benefit.icon size={24} />
                      </div>
                      <h4 className="text-lg font-bold">{benefit.title}</h4>
                      <p className="text-body text-sm">{benefit.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process */}
              <div className="flex flex-col gap-6">
                <h2 className="text-3xl">Our Professional Process</h2>
                <div className="flex flex-col gap-4">
                  {service.process.map((step: string, i: number) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-brand-gold text-white flex items-center justify-center font-bold shrink-0">
                        {i + 1}
                      </div>
                      <p className="text-headline font-medium">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="flex flex-col gap-8">
              <div className="bg-brand-blue rounded-2xl p-8 text-white flex flex-col gap-6 sticky top-24">
                <h3 className="text-2xl text-white">Schedule Your Service</h3>
                <p className="text-blue-100">
                  Ready to experience the difference? Contact us now for a free quote or to schedule your appointment.
                </p>
                <div className="flex flex-col gap-4">
                  <a 
                    href="tel:+14708382105" 
                    className="flex items-center justify-center gap-3 bg-white text-brand-blue font-bold py-4 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    <Phone size={20} />
                    (470) 838-2105
                  </a>
                  <a 
                    href="https://calendly.com/kkairquality/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold text-center py-4"
                  >
                    Schedule Call
                  </a>
                  <div className="mt-4 pt-4 border-t border-white/10 flex flex-col items-center gap-2">
                    <a 
                      href="https://calendly.com/kkairquality/30min"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center bg-white text-brand-blue hover:bg-brand-gold hover:text-white py-3 rounded-full text-sm font-bold transition-all duration-300 shadow-sm"
                    >
                      Schedule Call
                    </a>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/10 text-center">
                  <p className="text-sm text-blue-200">Serving all of Georgia</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto flex flex-col gap-8">
            <h2 className="text-3xl md:text-4xl">Don't Wait for a Problem</h2>
            <p className="text-lg text-body">
              Regular maintenance is the key to a healthy home and an efficient HVAC system. Schedule your {service.title} today.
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
              <a href="tel:+14708382105" className="btn-blue px-10 py-4 flex items-center justify-center gap-2">
                <Phone size={20} /> Call Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
