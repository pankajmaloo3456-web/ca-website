import React, { useState, useMemo } from 'react';
import { Course, Combo } from '../types';
import CourseCard from './CourseCard';
import ComboCard from './ComboCard';
import FilterSidebar from './FilterSidebar';
import { FACULTIES } from '../constants';

interface CourseListingProps {
  courses: Course[];
  combos: Combo[];
  onAddToCart: (course: Course) => void;
  onAddComboToCart: (combo: Combo) => void;
}

const CourseListing: React.FC<CourseListingProps> = ({ courses, combos, onAddToCart, onAddComboToCart }) => {
  const [filters, setFilters] = useState({
    category: 'all',
    faculty: 'all',
    subject: 'all',
    search: '',
    offeringType: 'all',
    courseType: 'all'
  });

  const handleFilterChange = (filterType: string, value: string) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      if (filters.offeringType === 'combo') return false;

      const categoryMatch = filters.category === 'all' || course.category === filters.category;
      const facultyMatch = filters.faculty === 'all' || course.faculty.id === filters.faculty;
      const subjectMatch = filters.subject === 'all' || course.subject === filters.subject;
      const courseTypeMatch = filters.courseType === 'all' || course.courseType === filters.courseType;
      const searchMatch = course.title.toLowerCase().includes(filters.search.toLowerCase()) || 
                          course.faculty.name.toLowerCase().includes(filters.search.toLowerCase());
      return categoryMatch && facultyMatch && subjectMatch && searchMatch && courseTypeMatch;
    });
  }, [courses, filters]);
  
  const filteredCombos = useMemo(() => {
     return combos.filter(combo => {
        if (filters.offeringType === 'single') return false;
        
        const searchMatch = combo.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                            combo.courses.some(c => c.title.toLowerCase().includes(filters.search.toLowerCase()));

        // More complex filters for combos can be added here if needed
        return searchMatch;
    });
  }, [combos, filters]);


  const uniqueSubjects = useMemo(() => {
    const subjects = courses.map(c => c.subject);
    return [...new Set(subjects)].sort();
  }, [courses]);

  const courseTypes: Course['courseType'][] = ['Regular', 'Fast-track', 'Exam Oriented'];
  
  const noResults = filteredCourses.length === 0 && filteredCombos.length === 0;

  return (
    <section id="courses" className="py-16 sm:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-accent">Our Premier Offerings</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                Find the perfect course or combo to accelerate your career, taught by industry experts.
            </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          <FilterSidebar 
            faculties={FACULTIES}
            subjects={uniqueSubjects}
            courseTypes={courseTypes}
            onFilterChange={handleFilterChange}
            currentFilters={filters}
          />
          <div className="w-full lg:w-3/4">
             <div className="mb-6">
                <input
                  type="text"
                  placeholder="Search for courses, combos, or faculties..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {noResults ? (
                 <p className="text-center text-gray-500 col-span-full">No offerings match your criteria.</p>
              ) : (
                <>
                  {filters.offeringType !== 'combo' && filteredCourses.map(course => (
                    <CourseCard key={course.id} course={course} onAddToCart={onAddToCart} />
                  ))}
                  {filters.offeringType !== 'single' && filteredCombos.map(combo => (
                    <ComboCard key={combo.id} combo={combo} onAddToCart={onAddComboToCart} />
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseListing;