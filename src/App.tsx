import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CourseListing from './components/CourseListing';
import FacultyShowcase from './components/FacultyShowcase';
import Footer from './components/Footer';
import CartModal from './components/CartModal';
import CourseDetailPage from './pages/CourseDetailPage';
import FacultyDetailPage from './pages/FacultyDetailPage';
import Chatbot from './components/Chatbot';
import SuccessStories from './components/SuccessStories';
import { COURSES, FACULTIES, COMBOS, SUCCESS_STORIES } from './constants';
import { Course, CartItem, Combo } from './types';

// Component to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};


function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (courseToAdd: Course) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === courseToAdd.id);
      if (existingItem) {
        setIsCartOpen(true);
        return prevItems;
      }
      setIsCartOpen(true);
      const newItem: CartItem = {
        id: courseToAdd.id,
        title: courseToAdd.title,
        price: courseToAdd.price,
        imageUrl: courseToAdd.imageUrl,
        quantity: 1,
        type: 'course',
        facultyName: courseToAdd.faculty.name
      };
      return [...prevItems, newItem];
    });
  };
  
  const handleAddComboToCart = (comboToAdd: Combo) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === comboToAdd.id);
      if (existingItem) {
        setIsCartOpen(true);
        return prevItems;
      }
      setIsCartOpen(true);
       const newItem: CartItem = {
        id: comboToAdd.id,
        title: comboToAdd.title,
        price: comboToAdd.price,
        imageUrl: comboToAdd.imageUrl,
        quantity: 1,
        type: 'combo',
        includedCourses: comboToAdd.courses.map(c => c.title)
      };
      return [...prevItems, newItem];
    });
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  const handleCheckout = () => {
    setCartItems([]);
  };

  const HomePage = () => (
    <>
      <HeroSection />
      <CourseListing 
        courses={COURSES} 
        combos={COMBOS}
        onAddToCart={handleAddToCart} 
        onAddComboToCart={handleAddComboToCart}
      />
      <SuccessStories stories={SUCCESS_STORIES} />
      <FacultyShowcase faculties={FACULTIES} />
    </>
  );

  return (
    <Router>
      <ScrollToTop />
      <div className="font-sans text-gray-800">
        <Header cartItemCount={cartItems.length} onCartClick={() => setIsCartOpen(true)} />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route 
              path="/course/:id" 
              element={<CourseDetailPage courses={COURSES} onAddToCart={handleAddToCart} />} 
            />
            <Route 
              path="/faculty/:id" 
              element={<FacultyDetailPage faculties={FACULTIES} courses={COURSES} onAddToCart={handleAddToCart} />} 
            />
            <Route path="/checkout" element={
              <div className="container mx-auto p-16 text-center min-h-[50vh] flex flex-col justify-center items-center">
                <h1 className="text-4xl font-bold font-serif text-secondary mb-4">Thank You!</h1>
                <p className="text-lg text-gray-700">Your order has been placed successfully.</p>
                <Link to="/" className="mt-8 inline-block bg-primary text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105">
                  Continue Shopping
                </Link>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
        <CartModal
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onRemoveItem={handleRemoveFromCart}
          onCheckout={handleCheckout}
        />
        <Chatbot courses={COURSES} faculties={FACULTIES} />
      </div>
    </Router>
  );
}

export default App;