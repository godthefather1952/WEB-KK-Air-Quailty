import React from 'react';
import { Star, Shield, Home, MapPin } from 'lucide-react';

const trustItems = [
  { icon: Star, text: "5-Star Rated Service" },
  { icon: Shield, text: "Licensed & Insured" },
  { icon: Home, text: "10,000+ Homes Serviced" },
  { icon: MapPin, text: "Serving all of Georgia" },
];

export default function TrustBar() {
  return (
    <div className="bg-white border-y border-border py-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {trustItems.map((item, index) => (
            <div key={index} className="flex items-center justify-center gap-3 text-center lg:text-left">
              <div className="w-12 h-12 rounded-full bg-brand-blue/5 flex items-center justify-center text-brand-blue shrink-0">
                <item.icon size={24} />
              </div>
              <span className="font-display font-bold text-headline text-sm md:text-base">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
