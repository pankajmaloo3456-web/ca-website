import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Course, Review } from '../types';
import StarRating from '../components/StarRating';
import VideoModal from '../components/VideoModal';

interface CourseDetailPageProps {
  courses: Course[];
  onAddToCart: (course: Course) => void;
}

const PlayIcon: React.FC<{className?: string}> = ({className}) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const ClockIcon = () => <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>;
const EyeIcon = () => <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>;
const GlobeIcon = () => <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h8a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.7 9a9 9 0 018.6 0M12 17.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"></path></svg>;
const DeviceIcon = () => <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>;

const CourseDetailPage: React.FC<CourseDetailPageProps> = ({ courses, onAddToCart }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === id);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  // State for reviews
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    if (course) {
      try {
        const allReviews: Review[] = JSON.parse(localStorage.getItem('bbbirtuals_reviews') || '[]');
        setReviews(allReviews.filter(r => r.courseId === course.id));
      } catch (error) {
        console.error("Failed to parse reviews from localStorage", error);
        setReviews([]);
      }
    }
  }, [course]);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim() || reviewRating === 0 || !course) {
      alert('Please fill out all fields and select a rating.');
      return;
    }
    
    const newReview: Review = {
      courseId: course.id,
      name: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      date: new Date().toLocaleDateString('en-GB'),
    };

    const allReviews: Review[] = JSON.parse(localStorage.getItem('bbbirtuals_reviews') || '[]');
    const updatedReviews = [...allReviews, newReview];
    localStorage.setItem('bbbirtuals_reviews', JSON.stringify(updatedReviews));

    setReviews(prev => [...prev, newReview]);
    setReviewName('');
    setReviewRating(0);
    setReviewComment('');
    setShowReviewForm(false);
  };
  
  if (!course) {
    return (
      <div className="container mx-auto p-16 text-center min-h-[50vh] flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold font-serif text-secondary mb-4">Course Not Found</h1>
        <p className="text-lg text-gray-700">We couldn't find the course you were looking for.</p>
        <Link to="/" className="mt-8 inline-block bg-primary text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105">
          Back to All Courses
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    onAddToCart(course);
  };

  const handleBuyNow = () => {
    onAddToCart(course);
    navigate('/checkout');
  };

  return (
    <>
    <div className="bg-gray-50 py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative h-64 md:h-auto group">
              <img className="h-full w-full object-cover" src={course.imageUrl} alt={course.title} />
              {course.demoVideoUrl && (
                 <div 
                    className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                    onClick={() => setIsDemoModalOpen(true)}
                  >
                    <div className="text-center text-white">
                      <PlayIcon className="h-16 w-16 mb-2 inline-block" />
                      <p className="font-bold text-lg">Watch Demo</p>
                    </div>
                 </div>
              )}
            </div>
            <div className="p-8 md:p-12 flex flex-col">
              <span className={`inline-block px-3 py-1 text-sm font-semibold rounded-full mb-4 self-start ${course.category === 'CA' ? 'bg-orange-100 text-orange-800' : course.category === 'CS' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                {course.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold font-serif text-accent mb-2">{course.title}</h1>
              <p className="text-gray-600 text-lg mb-4">{course.subject}</p>

              <div className="flex items-center mb-6">
                <span className="text-yellow-500 font-bold mr-2 text-lg">{course.rating}</span>
                <StarRating rating={course.rating} />
                <span className="text-gray-500 text-md ml-3">({course.reviews} reviews)</span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 text-sm text-gray-700">
                  <div className="flex items-center gap-2"><ClockIcon /> <div><strong>Validity:</strong> {course.validity}</div></div>
                  <div className="flex items-center gap-2"><EyeIcon /> <div><strong>Views:</strong> {course.views}</div></div>
                  <div className="flex items-center gap-2"><GlobeIcon /> <div><strong>Language:</strong> {course.language}</div></div>
                  <div className="flex items-center gap-2"><DeviceIcon /> <div><strong>Supports:</strong> {course.deviceCompatibility.join(', ')}</div></div>
              </div>
              
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold text-secondary">₹{course.price.toLocaleString('en-IN')}</span>
                {course.originalPrice && (
                  <span className="text-lg text-gray-500 line-through ml-3">₹{course.originalPrice.toLocaleString('en-IN')}</span>
                )}
              </div>
              
              <div className="mt-auto">
                <div className="space-y-4">
                   {course.demoVideoUrl && (
                    <button 
                      onClick={() => setIsDemoModalOpen(true)}
                      className="w-full flex items-center justify-center gap-2 bg-white text-secondary border-2 border-secondary font-bold py-3 px-6 rounded-lg hover:bg-secondary/10 transition duration-300 text-lg"
                    >
                      <PlayIcon className="h-6 w-6" />
                      Watch Demo
                    </button>
                  )}
                  <div className="flex items-center justify-between gap-4">
                    <button 
                      onClick={handleAddToCart}
                      className="w-full bg-primary/20 text-primary border border-primary font-bold py-3 px-6 rounded-lg hover:bg-primary/30 transition duration-300 text-lg"
                    >
                      Add to Cart
                    </button>
                    <button 
                      onClick={handleBuyNow}
                      className="w-full bg-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition duration-300 text-lg"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
          
          <div className="p-8 md:p-12 border-t">
             <h2 className="text-2xl font-bold font-serif text-accent mb-4">About this course</h2>
             <p className="text-gray-700 leading-relaxed max-w-4xl">{course.description}</p>
          </div>

          {course.syllabus && course.syllabus.length > 0 && (
            <div className="p-8 md:p-12 border-t bg-gray-50">
              <h2 className="text-2xl font-bold font-serif text-accent mb-6 text-center">Course Syllabus</h2>
              <div className="max-w-3xl mx-auto space-y-3">
                {course.syllabus.map((module, index) => (
                  <details key={index} className="bg-white p-4 rounded-lg shadow-sm border group transition-all duration-300" open={index === 0}>
                    <summary className="font-semibold text-lg cursor-pointer list-none flex justify-between items-center text-accent group-hover:text-primary">
                      <span>{module.module}</span>
                      <span className="transform transition-transform duration-300 group-open:rotate-180">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </span>
                    </summary>
                    <ul className="mt-4 pl-4 list-disc space-y-2 text-gray-700">
                      {module.topics.map((topic, topicIndex) => (
                        <li key={topicIndex}>{topic}</li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </div>
          )}
          
          <div className="p-8 md:p-12 border-t">
             <h2 className="text-2xl font-bold font-serif text-accent mb-6 text-center">Meet Your Instructor</h2>
             <div className="max-w-lg mx-auto bg-white rounded-lg shadow-md p-6 flex items-center space-x-6">
                <img className="w-24 h-24 rounded-full border-4 border-primary flex-shrink-0" src={course.faculty.imageUrl} alt={course.faculty.name} />
                <div>
                  <h3 className="text-xl font-bold text-accent">{course.faculty.name}</h3>
                  <p className="text-primary font-medium">{course.faculty.specialization.join(', ')}</p>
                  <p className="text-gray-600 mt-2 text-sm">{course.faculty.bio}</p>
                </div>
             </div>
          </div>

          {/* Student Reviews Section */}
          <div className="p-8 md:p-12 border-t bg-gray-50">
            <h2 className="text-2xl font-bold font-serif text-accent mb-6 text-center">Student Reviews</h2>
            <div className="max-w-3xl mx-auto">
              {reviews.length > 0 ? (
                <div className="space-y-6">
                  {reviews.map((review, index) => (
                    <div key={index} className="bg-white p-6 rounded-lg shadow-sm border">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-lg text-accent">{review.name}</h4>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <div className="mb-2">
                        <StarRating rating={review.rating} />
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500">No reviews yet. Be the first to review this course!</p>
              )}

              <div className="mt-8">
                <button 
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="w-full bg-primary/20 text-primary border border-primary font-bold py-3 px-6 rounded-lg hover:bg-primary/30 transition duration-300 text-lg"
                >
                  {showReviewForm ? 'Cancel' : 'Write a Review'}
                </button>
                {showReviewForm && (
                  <form onSubmit={handleReviewSubmit} className="mt-6 bg-white p-6 rounded-lg shadow-md border animate-fade-in">
                    <h3 className="text-xl font-bold mb-4">Your Review</h3>
                    <div className="mb-4">
                      <label htmlFor="reviewName" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                      <input type="text" id="reviewName" value={reviewName} onChange={e => setReviewName(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" required />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                      <div className="flex space-x-1">
                        {[1,2,3,4,5].map(star => (
                          <button key={star} type="button" onClick={() => setReviewRating(star)} className="text-3xl focus:outline-none">
                            <span className={star <= reviewRating ? 'text-yellow-400' : 'text-gray-300'}>★</span>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="mb-4">
                      <label htmlFor="reviewComment" className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                      <textarea id="reviewComment" value={reviewComment} onChange={e => setReviewComment(e.target.value)} rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" required></textarea>
                    </div>
                    <button type="submit" className="w-full bg-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition duration-300">Submit Review</button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <VideoModal
      isOpen={isDemoModalOpen}
      onClose={() => setIsDemoModalOpen(false)}
      videoUrl={course.demoVideoUrl}
    />
    </>
  );
};

export default CourseDetailPage;
