import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface HeaderProps {
    cartItemCount: number;
    onCartClick: () => void;
}

const ShoppingCartIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const UserIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);


const Header: React.FC<HeaderProps> = ({ cartItemCount, onCartClick }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleScrollLink = (targetId: string) => {
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById(targetId);
                element?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            const element = document.getElementById(targetId);
            element?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <Link to="/" className="text-3xl font-bold font-serif text-accent">
                          BBB<span className="text-primary">irtuals</span>
                        </Link>
                    </div>
                    <nav className="hidden md:flex md:space-x-8">
                        <Link to="/" className="font-medium text-gray-700 hover:text-primary transition duration-150 ease-in-out">Home</Link>
                        <button onClick={() => handleScrollLink('courses')} className="font-medium text-gray-700 hover:text-primary transition duration-150 ease-in-out">Courses</button>
                        <button onClick={() => handleScrollLink('faculties')} className="font-medium text-gray-700 hover:text-primary transition duration-150 ease-in-out">Faculties</button>
                        <Link to="/" className="font-medium text-gray-700 hover:text-primary transition duration-150 ease-in-out">About Us</Link>
                    </nav>
                    <div className="flex items-center space-x-4">
                        <button className="text-gray-700 hover:text-primary relative" onClick={onCartClick}>
                           <ShoppingCartIcon />
                            {cartItemCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {cartItemCount}
                                </span>
                            )}
                        </button>
                        <button className="text-gray-700 hover:text-primary">
                            <UserIcon />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;