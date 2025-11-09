

import React from 'react';
import { Link } from 'react-router-dom';
import { Faculty } from '../types';

interface FacultyShowcaseProps {
  faculties: Faculty[];
}

const FacultyCard: React.FC<{ faculty: Faculty }> = ({ faculty }) => (
  <div className="text-center group">
    <Link to={`/faculty/${faculty.id}`} className="inline-block">
      <img 
        src={faculty.imageUrl} 
        alt={faculty.name} 
        className="w-40 h-40 rounded-full mx-auto border-4 border-white shadow-lg group-hover:border-primary transition-all duration-300 transform group-hover:scale-105"
      />
      <h3 className="mt-4 text-xl font-bold font-serif text-accent group-hover:text-primary transition-colors">{faculty.name}</h3>
      <p className="mt-1 text-gray-600">{faculty.specialization.join(', ')}</p>
    </Link>
  </div>
);

const FacultyShowcase: React.FC<FacultyShowcaseProps> = ({ faculties }) => {
  return (
    <section id="faculties" className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-accent">Meet Our Expert Faculties</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Learn from the best minds in the industry, dedicated to your success.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {faculties.map(faculty => (
            <FacultyCard key={faculty.id} faculty={faculty} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacultyShowcase;