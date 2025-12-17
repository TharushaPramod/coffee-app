import { useState } from 'react';
import { Menu, X, Coffee } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom'; 

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation(); 

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Menu', path: '/menu' },
        { name: 'Services', path: '/services' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="fixed z-50 w-full py-4 transition-all duration-300 border-b shadow-lg bg-stone-900/95 backdrop-blur-sm border-stone-800">
            <div className="container flex items-center justify-between px-6 mx-auto">
                
                {/* Logo */}
                <Link to="/" className="flex items-center flex-none gap-2 font-serif text-2xl font-bold text-white transition-transform hover:scale-105">
                    <Coffee className="w-8 h-8 text-coffee-500" />
                    <span>Bean & Brew</span>
                </Link>

                {/* Desktop Menu */}
                <div className="items-center justify-center flex-1 hidden space-x-10 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`text-sm font-medium tracking-wide transition-colors hover:text-white hover:scale-105 decoration-coffee-500 decoration-2 underline-offset-4 ${
                                isActive(link.path) ? 'text-white font-bold' : 'text-stone-300'
                            }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center flex-none gap-4">
                    <Link
                        to="/contact"
                        className="hidden px-6 py-2.5 text-sm font-semibold text-white transition-all transform rounded-full bg-coffee-600 hover:bg-coffee-700 hover:shadow-coffee-900/50 hover:shadow-lg md:block"
                    >
                        Order Now
                    </Link>

                    <button
                        className="text-stone-300 hover:text-white md:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="absolute left-0 w-full border-t bg-stone-900 border-stone-800 md:hidden">
                    <div className="container flex flex-col px-6 py-6 mx-auto space-y-4 shadow-2xl">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                               
                                className={`block text-lg font-medium transition-colors ${
                                    isActive(link.path) 
                                    ? 'text-white font-bold pl-2 border-l-4 border-coffee-500' // Active Style
                                    : 'text-stone-300 hover:text-coffee-400' // Inactive Style
                                }`}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/contact"
                            className="inline-block w-full px-6 py-3 text-center text-white transition-colors rounded-lg bg-coffee-600 hover:bg-coffee-700"
                            onClick={() => setIsOpen(false)}
                        >
                            Order Now
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;