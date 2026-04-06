import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/useIsMobile';

function FAQItem({ question, answer }: { question: string; answer: string; key?: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();

  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:text-brand-blue transition-colors group"
      >
        <span className="text-lg font-bold text-headline group-hover:text-brand-blue">{question}</span>
        {isOpen ? (
          <Minus className="text-brand-blue shrink-0 transition-colors duration-300" size={24} />
        ) : (
          <Plus className="text-gray-400 shrink-0 transition-colors duration-300" size={24} />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: isMobile ? 0.2 : 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-body leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const faqs = [
  {
    question: "How often should ducts be cleaned?",
    answer: "We recommend professional air duct cleaning every 3 to 5 years. However, if you have pets, smokers in the home, or family members with allergies or asthma, you may benefit from more frequent cleanings every 2 to 3 years."
  },
  {
    question: "How long does it take?",
    answer: "A standard air duct cleaning typically takes 2 to 4 hours depending on the size of the home and the number of vents. Dryer vent cleaning usually takes about 45 minutes to an hour when performed as a standalone service."
  },
  {
    question: "Will it make a mess?",
    answer: "No. We use a high-powered, sealed vacuum system that creates negative pressure throughout your ductwork. This ensures that all dust and debris are pulled directly into our containment system, leaving your home as clean as we found it."
  },
  {
    question: "Why is dryer vent cleaning important?",
    answer: "Lint buildup is the leading cause of dryer fires in US homes. Regular cleaning significantly reduces fire risk, improves dryer efficiency (saving you money on energy bills), and extends the life of your appliance by preventing overheating."
  }
];

export default function FAQ() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-body max-w-2xl mx-auto">
            Everything you need to know about our professional cleaning services.
          </p>
        </div>
        <div className="card-shadow p-6 md:p-10">
          {faqs.map((faq, index) => (
            <FAQItem key={`faq-${index}`} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
