import React from 'react';

const HeroSection: React.FC = () => {
  const handleExploreClick = () => {
    const coursesSection = document.getElementById('courses');
    if (coursesSection) {
      coursesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section 
      className="relative bg-cover bg-center py-24 md:py-40 text-white" 
      style={{ backgroundImage: "url('https://picsum.photos/seed/learn/1600/900')" }}
    >
      <div className="absolute inset-0 bg-accent bg-opacity-70"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold font-serif leading-tight mb-4">
          Unlock Your Professional Success
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-primary">
          Master CA, CS, & CMA with India's Top Faculties. Your journey to excellence starts here.
        </p>
        <div className="flex justify-center">
          <button
            onClick={handleExploreClick}
            className="bg-primary hover:bg-opacity-90 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105"
          >
            Explore Courses
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;