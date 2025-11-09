import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CartItem } from '../types';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose, cartItems, onRemoveItem, onCheckout }) => {
  const navigate = useNavigate();
  if (!isOpen) return null;

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    console.log('--- Simulating Checkout ---');
    console.log('Purchasing Items:', cartItems);
    console.log(`Total Amount: ₹${total.toLocaleString('en-IN')}`);
    console.log('---------------------------');
    onCheckout();
    onClose();
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end" onClick={onClose}>
      <div 
        className="w-full max-w-md h-full bg-white shadow-xl flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold font-serif text-accent">Your Cart</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-3xl leading-none">&times;</button>
        </div>
        
        {cartItems.length === 0 ? (
          <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <p className="text-gray-500">Your cart is empty.</p>
            <button onClick={onClose} className="mt-4 bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-opacity-90 transition duration-300">
                Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-grow overflow-y-auto p-6 space-y-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-start gap-4">
                  <img src={item.imageUrl} alt={item.title} className="w-24 h-16 object-cover rounded-md" />
                  <div className="flex-grow">
                    <h3 className="font-semibold text-sm">{item.title}</h3>
                    {item.type === 'course' && item.facultyName && (
                        <p className="text-gray-500 text-xs">by {item.facultyName}</p>
                    )}
                    {item.type === 'combo' && item.includedCourses && (
                        <p className="text-gray-500 text-xs italic">{item.includedCourses.length} courses included</p>
                    )}
                    <p className="font-bold text-secondary mt-1">₹{item.price.toLocaleString('en-IN')}</p>
                  </div>
                  <button onClick={() => onRemoveItem(item.id)} className="text-red-500 hover:text-red-700 text-2xl font-semibold leading-none">&times;</button>
                </div>
              ))}
            </div>
            <div className="p-6 border-t bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold">Subtotal</span>
                <span className="text-2xl font-bold text-secondary">₹{total.toLocaleString('en-IN')}</span>
              </div>
              <button 
                onClick={handleCheckout}
                className="w-full bg-secondary text-white font-bold py-3 rounded-lg hover:bg-opacity-90 transition duration-300"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartModal;
