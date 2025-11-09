import React from 'react';
import { Combo } from '../types';
import ComboCard from './ComboCard';

interface ComboOffersProps {
  combos: Combo[];
  onAddToCart: (combo: Combo) => void;
}

const ComboOffers: React.FC<ComboOffersProps> = ({ combos, onAddToCart }) => {
  if (!combos || combos.length === 0) {
    return null;
  }

  return (
    <section id="combos" className="py-16 sm:py-24 bg-orange-50/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-accent">Combo Offers & Bundles</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                Get the best value by bundling courses. Save big on your path to success!
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {combos.map(combo => (
            <ComboCard key={combo.id} combo={combo} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComboOffers;
