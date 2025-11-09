import React from 'react';
import { Course } from '../types';
import StarRating from './StarRating';
import { Link, useNavigate } from 'react-router-dom';

interface CourseCardProps {
  course: Course;
  onAddToCart: (course: Course) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onAddToCart }) => {
  const navigate = useNavigate();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    onAddToCart(course);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    console.log(`Simulating direct purchase for: ${course.title}, ID: ${course.id}`);
    onAddToCart(course);
    navigate('/checkout');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out flex flex-col">
      <Link to={`/course/${course.id}`} className="block hover:opacity-90 transition-opacity">
        <img className="h-48 w-full object-cover" src={course.imageUrl} alt={course.title} />
      </Link>
      <div className="p-6 flex flex-col flex-grow">
        <span className={`inline-block px-3 py-1 text-sm font-semibold rounded-full mb-3 self-start ${course.category === 'CA' ? 'bg-orange-100 text-orange-800' : course.category === 'CS' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
          {course.category}
        </span>
        <h3 className="text-xl font-bold font-serif text-accent mb-2 flex-grow">
          <Link to={`/course/${course.id}`} className="hover:text-primary transition-colors duration-200">
            {course.title}
          </Link>
        </h3>
        <p className="text-gray-600 text-sm mb-4">By {course.faculty.name}</p>
        <div className="flex items-center mb-4">
          <span className="text-yellow-500 font-bold mr-1">{course.rating}</span>
          <StarRating rating={course.rating} />
          <span className="text-gray-500 text-sm ml-2">({course.reviews} reviews)</span>
        </div>
        <div className="mt-auto">
          <div className="flex items-baseline mb-4">
            <span className="text-2xl font-bold text-secondary">₹{course.price.toLocaleString('en-IN')}</span>
            {course.originalPrice && (
              <span className="text-sm text-gray-500 line-through ml-2">₹{course.originalPrice.toLocaleString('en-IN')}</span>
            )}
          </div>
          <div className="flex items-center justify-between gap-2">
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-primary/20 text-primary border border-primary font-semibold py-2 px-4 rounded-lg hover:bg-primary/30 transition duration-300"
            >
              Add to Cart
            </button>
            <button 
              onClick={handleBuyNow}
              className="flex-1 bg-secondary text-white font-semibold py-2 px-4 rounded-lg hover:bg-opacity-90 transition duration-300"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;