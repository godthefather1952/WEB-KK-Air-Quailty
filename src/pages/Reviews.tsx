import React from 'react';
import { Star, Quote, User } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useIsMobile } from '@/hooks/useIsMobile';

const reviews = [
  {
    name: "Sarah Johnson",
    location: "Atlanta, GA",
    text: "The difference in air quality was immediate. My son's allergies have significantly improved since the cleaning. Highly recommend!",
    rating: 5
  },
  {
    name: "Michael Chen",
    location: "Marietta, GA",
    text: "Professional, punctual, and thorough. They showed me the before and after photos of my dryer vent—I couldn't believe how much lint was in there!",
    rating: 5
  },
  {
    name: "Emily Davis",
    location: "Savannah, GA",
    text: "Excellent service from start to finish. The technicians were very respectful of my home and left everything spotless.",
    rating: 5
  },
  {
    name: "Robert Wilson",
    location: "Alpharetta, GA",
    text: "I've used several duct cleaning companies over the years, but these guys are by far the best. Their equipment is top-notch.",
    rating: 5
  },
  {
    name: "Jessica Taylor",
    location: "Augusta, GA",
    text: "Great experience. They explained the whole process and were very transparent about pricing. No hidden fees!",
    rating: 5
  },
  {
    name: "David Miller",
    location: "Macon, GA",
    text: "Very impressed with the HVAC inspection. They found a small issue that could have turned into a major repair later on.",
    rating: 5
  }
];

export default function Reviews() {
  const isMobile = useIsMobile();

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="bg-brand-blue py-20 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl text-white mb-6">Customer Reviews</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Don't just take our word for it. See what our satisfied customers across Georgia have to say about our services.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-12 md:gap-24">
            <div className="flex flex-col items-center gap-2">
              <div className="flex text-brand-gold">
                {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={24} />)}
              </div>
              <span className="text-3xl font-bold text-headline">4.9 / 5.0</span>
              <span className="text-sm text-gray-500 font-medium">Average Rating</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-3xl font-bold text-headline">1,200+</span>
              <span className="text-sm text-gray-500 font-medium">Verified Reviews</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-3xl font-bold text-headline">98%</span>
              <span className="text-sm text-gray-500 font-medium">Recommendation Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: isMobile ? 0.3 : 0.5,
                  delay: isMobile ? 0 : i * 0.1 
                }}
                className="card-shadow p-8 flex flex-col gap-6"
              >
                <div className="flex justify-between items-start">
                  <div className="flex text-brand-gold">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} size={16} fill={star <= review.rating ? "currentColor" : "none"} />
                    ))}
                  </div>
                  <Quote className="text-brand-blue/10" size={40} />
                </div>
                <p className="text-headline font-medium leading-relaxed italic">
                  "{review.text}"
                </p>
                <div className="mt-auto flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-blue/5 flex items-center justify-center text-brand-blue">
                    <User size={24} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-headline">{review.name}</span>
                    <span className="text-xs text-gray-500">{review.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto flex flex-col gap-8">
            <h2 className="text-3xl md:text-4xl">Ready to Join Our Happy Customers?</h2>
            <p className="text-lg text-body">
              Experience the premium service that everyone is talking about. Book your cleaning today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-gold px-10 py-4">Book Your Service</Link>
              <Link to="/contact" className="btn-blue px-10 py-4">Get a Free Quote</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
