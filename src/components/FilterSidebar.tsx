import React from 'react';
import { Faculty, CourseCategory, Course } from '../types';

interface FilterSidebarProps {
  faculties: Faculty[];
  subjects: string[];
  courseTypes: Course['courseType'][];
  onFilterChange: (filterType: string, value: string) => void;
  currentFilters: { 
    category: string, 
    faculty: string, 
    subject: string,
    offeringType: string,
    courseType: string
  };
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ faculties, subjects, courseTypes, onFilterChange, currentFilters }) => {
  const isComboSelected = currentFilters.offeringType === 'combo';
  
  return (
    <aside className="w-full lg:w-1/4">
      <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
        <h3 className="text-xl font-bold font-serif text-accent mb-4">Filter Options</h3>
        
        {/* Offering Type Filter */}
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Offering Type</h4>
          <div className="space-y-2">
            <label className="flex items-center">
              <input type="radio" name="offeringType" value="all" checked={currentFilters.offeringType === 'all'} onChange={(e) => onFilterChange('offeringType', e.target.value)} className="form-radio text-primary focus:ring-primary"/>
              <span className="ml-2 text-sm">All Offerings</span>
            </label>
            <label className="flex items-center">
              <input type="radio" name="offeringType" value="single" checked={currentFilters.offeringType === 'single'} onChange={(e) => onFilterChange('offeringType', e.target.value)} className="form-radio text-primary focus:ring-primary"/>
              <span className="ml-2 text-sm">Single Subject</span>
            </label>
            <label className="flex items-center">
              <input type="radio" name="offeringType" value="combo" checked={currentFilters.offeringType === 'combo'} onChange={(e) => onFilterChange('offeringType', e.target.value)} className="form-radio text-primary focus:ring-primary"/>
              <span className="ml-2 text-sm">Combo Offers</span>
            </label>
          </div>
        </div>

        {/* Course Type Filter */}
        <div className={`mb-6 transition-opacity duration-300 ${isComboSelected ? 'opacity-50 cursor-not-allowed' : ''}`}>
          <h4 className="font-semibold mb-3">Course Type</h4>
          <div className="space-y-2">
             <label className="flex items-center">
              <input type="radio" name="courseType" value="all" checked={currentFilters.courseType === 'all'} onChange={(e) => onFilterChange('courseType', e.target.value)} className="form-radio text-primary focus:ring-primary" disabled={isComboSelected}/>
              <span className="ml-2 text-sm">All Types</span>
            </label>
            {courseTypes.map(type => (
               <label key={type} className="flex items-center">
                <input type="radio" name="courseType" value={type} checked={currentFilters.courseType === type} onChange={(e) => onFilterChange('courseType', e.target.value)} className="form-radio text-primary focus:ring-primary" disabled={isComboSelected}/>
                <span className="ml-2 text-sm">{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className={`mb-6 transition-opacity duration-300 ${isComboSelected ? 'opacity-50 cursor-not-allowed' : ''}`}>
          <h4 className="font-semibold mb-2">Category</h4>
          <select 
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-100"
            value={currentFilters.category}
            onChange={(e) => onFilterChange('category', e.target.value)}
            disabled={isComboSelected}
          >
            <option value="all">All Categories</option>
            {Object.values(CourseCategory).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Subject Filter */}
        <div className={`mb-6 transition-opacity duration-300 ${isComboSelected ? 'opacity-50 cursor-not-allowed' : ''}`}>
          <h4 className="font-semibold mb-2">Subject</h4>
           <select 
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-100"
            value={currentFilters.subject}
            onChange={(e) => onFilterChange('subject', e.target.value)}
            disabled={isComboSelected}
          >
            <option value="all">All Subjects</option>
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>
        
        {/* Faculty Filter */}
        <div className={`transition-opacity duration-300 ${isComboSelected ? 'opacity-50 cursor-not-allowed' : ''}`}>
          <h4 className="font-semibold mb-2">Faculty</h4>
           <select 
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-100"
            value={currentFilters.faculty}
            onChange={(e) => onFilterChange('faculty', e.target.value)}
            disabled={isComboSelected}
          >
            <option value="all">All Faculties</option>
            {faculties.map(faculty => (
              <option key={faculty.id} value={faculty.id}>{faculty.name}</option>
            ))}
          </select>
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;