import React from 'react';
import { SuccessStory } from '../types';
import TestimonialCard from './TestimonialCard';

interface SuccessStoriesProps {
  stories: SuccessStory[];
}

const SuccessStories: React.FC<SuccessStoriesProps> = ({ stories }) => {
  if (!stories || stories.length === 0) {
    return null;
  }

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-accent">Our Achievers</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                Hear from students who trusted us and achieved their goals.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <TestimonialCard key={index} story={story} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;