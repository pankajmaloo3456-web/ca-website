

import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-accent text-textLight">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold font-serif text-white">BBB<span className="text-primary">irtuals</span></h3>
                        <p className="mt-2 text-gray-300">Your trusted partner in professional education.</p>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-4 text-primary">Quick Links</h4>
                        <ul>
                            <li className="mb-2"><a href="#" className="hover:text-primary">Home</a></li>
                            <li className="mb-2"><a href="#courses" className="hover:text-primary">Courses</a></li>
                            <li className="mb-2"><a href="#faculties" className="hover:text-primary">Faculties</a></li>
                            <li className="mb-2"><a href="#" className="hover:text-primary">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-4 text-primary">Courses</h4>
                        <ul>
                            <li className="mb-2"><a href="#" className="hover:text-primary">CA - Chartered Accountancy</a></li>
                            <li className="mb-2"><a href="#" className="hover:text-primary">CS - Company Secretary</a></li>
                            <li className="mb-2"><a href="#" className="hover:text-primary">CMA - Cost Management</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-4 text-primary">Contact Us</h4>
                        <p className="mb-2">123 Education Lane, New Delhi, India</p>
                        <p className="mb-2">Email: support@bbbirtuals.com</p>
                        <p>Phone: +91 12345 67890</p>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
                    <p>&copy; {new Date().getFullYear()} BBBirtuals. All Rights Reserved. Designed with ❤️ in India.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;