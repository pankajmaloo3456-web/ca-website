import React from 'react';
import { Combo } from '../types';

interface ComboCardProps {
  combo: Combo;
  onAddToCart: (combo: Combo) => void;
}

const CheckIcon: React.FC = () => (
    <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
);

const ComboCard: React.FC<ComboCardProps> = ({ combo, onAddToCart }) => {
  const savings = combo.originalPrice - combo.price;

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out flex flex-col border-2 border-primary/50">
      <div className="relative">
        <img className="h-48 w-full object-cover" src={combo.imageUrl} alt={combo.title} />
        <div className="absolute top-0 right-0 bg-secondary text-white font-bold px-3 py-1 m-2 rounded-md text-sm">
            SAVE ₹{savings.toLocaleString('en-IN')}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold font-serif text-accent mb-3">{combo.title}</h3>
        <div className="mb-4 space-y-2 flex-grow">
            <p className="font-semibold text-gray-700">Includes:</p>
            <ul className="text-sm text-gray-600 space-y-1">
                {combo.courses.map(course => (
                    <li key={course.id} className="flex items-start">
                        <CheckIcon />
                        <span>{course.title}</span>
                    </li>
                ))}
            </ul>
        </div>
        <div className="mt-auto">
          <div className="flex items-baseline mb-4">
            <span className="text-3xl font-bold text-secondary">₹{combo.price.toLocaleString('en-IN')}</span>
            <span className="text-md text-gray-500 line-through ml-2">₹{combo.originalPrice.toLocaleString('en-IN')}</span>
          </div>
          <button 
            onClick={() => onAddToCart(combo)}
            className="w-full bg-secondary text-white font-bold py-3 rounded-lg hover:bg-opacity-90 transition duration-300"
          >
            Add Combo to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComboCard;
