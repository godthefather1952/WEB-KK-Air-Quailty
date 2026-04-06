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
      <div className="container mx-auto px-2 md:px-6">
        <div className="flex flex-nowrap items-center justify-between gap-2 md:gap-8 w-full">
          {trustItems.map((item, index) => (
            <div key={index} className="flex items-center justify-center gap-1 md:gap-3 text-left shrink-0">
              <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-12 md:h-12 rounded-full bg-brand-blue/5 flex items-center justify-center text-brand-blue shrink-0">
                <item.icon className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-6 md:h-6" />
              </div>
              <span className="font-display font-bold text-headline text-[6px] sm:text-[8px] md:text-sm lg:text-base whitespace-nowrap">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
