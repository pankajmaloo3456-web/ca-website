
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Course, Faculty } from '../types';
import CourseCard from '../components/CourseCard';

interface FacultyDetailPageProps {
  faculties: Faculty[];
  courses: Course[];
  onAddToCart: (course: Course) => void;
}

const FacultyDetailPage: React.FC<FacultyDetailPageProps> = ({ faculties, courses, onAddToCart }) => {
  const { id } = useParams<{ id: string }>();
  const faculty = faculties.find(f => f.id === id);
  const facultyCourses = courses.filter(c => c.faculty.id === id);

  if (!faculty) {
    return (
      <div className="container mx-auto p-16 text-center min-h-[50vh] flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold font-serif text-secondary mb-4">Faculty Not Found</h1>
        <p className="text-lg text-gray-700">We couldn't find the faculty member you were looking for.</p>
        <Link to="/" className="mt-8 inline-block bg-primary text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50">
      {/* Faculty Bio Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-shrink-0">
              <img 
                className="w-48 h-48 rounded-full border-8 border-primary shadow-xl" 
                src={faculty.imageUrl} 
                alt={faculty.name} 
              />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold font-serif text-accent mb-2">{faculty.name}</h1>
              <p className="text-xl text-secondary font-semibold mb-4">{faculty.specialization.join(' | ')}</p>
              <p className="text-gray-700 leading-relaxed max-w-2xl">{faculty.bio}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses by Faculty Section */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-serif text-accent mb-8 text-center">Courses by {faculty.name}</h2>
          {facultyCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {facultyCourses.map(course => (
                <CourseCard key={course.id} course={course} onAddToCart={onAddToCart} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No courses found for this faculty member yet.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default FacultyDetailPage;
