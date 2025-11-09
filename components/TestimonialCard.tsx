import React from 'react';
import { SuccessStory } from '../types';

interface TestimonialCardProps {
  story: SuccessStory;
}

const QuoteIcon: React.FC = () => (
    <svg className="w-10 h-10 text-primary/20 absolute top-0 left-0 transform -translate-x-3 -translate-y-3" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M9.333 8h-2.667v-2.667h2.667v2.667zM15.333 8h-2.667v-2.667h2.667v2.667zM21.333 8h-2.667v-2.667h2.667v2.667z" />
    </svg>
);


const TestimonialCard: React.FC<TestimonialCardProps> = ({ story }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300 ease-in-out">
        <img 
            className="w-28 h-28 rounded-full border-4 border-primary shadow-md -mt-20 mb-4"
            src={story.imageUrl} 
            alt={story.name} 
        />
        <h3 className="text-xl font-bold font-serif text-accent">{story.name}</h3>
        <p className="text-secondary font-semibold mb-4">{story.achievement}</p>
        <div className="relative text-gray-600">
            <QuoteIcon />
            <p className="italic">"{story.quote}"</p>
        </div>
    </div>
  );
};

export default TestimonialCard;